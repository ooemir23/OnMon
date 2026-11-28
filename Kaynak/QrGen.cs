using System;
using System.Collections.Generic;
using System.Drawing;
using System.Text;

namespace ProSystemMonitor
{
    /// <summary>Bağımsız, çevrimdışı QR kod üretici (Byte modu, ECC-L, Sürüm 1–4).</summary>
    internal static class QrGen
    {
        // Sürüm 1..4 ECC-L: [totalDataBytes, ecBytes]
        private static readonly int[] DataCap = { 0, 19, 34, 55, 80 };
        private static readonly int[] EcCount = { 0, 7, 10, 15, 20 };
        private static readonly int[] AlignPos = { 0, 0, 18, 22, 26 };

        public static Bitmap Render(string text, int pixelsPerModule, int quietZone)
        {
            if (pixelsPerModule < 1) pixelsPerModule = 5;
            if (quietZone < 0) quietZone = 2;

            bool[,] m = Encode(text ?? "");
            int n = m.GetLength(0);
            int imgSz = (n + quietZone * 2) * pixelsPerModule;
            var bmp = new Bitmap(imgSz, imgSz);
            using (Graphics g = Graphics.FromImage(bmp))
            {
                g.Clear(Color.White);
                using (var br = new SolidBrush(Color.FromArgb(14, 16, 22)))
                {
                    for (int r = 0; r < n; r++)
                        for (int c = 0; c < n; c++)
                            if (m[r, c])
                                g.FillRectangle(br, (c + quietZone) * pixelsPerModule, (r + quietZone) * pixelsPerModule, pixelsPerModule, pixelsPerModule);
                }
            }
            return bmp;
        }

        private static bool[,] Encode(string text)
        {
            byte[] utf = Encoding.UTF8.GetBytes(text);
            int ver = 1;
            while (ver <= 4 && utf.Length + 2 > DataCap[ver]) ver++;
            if (ver > 4)
            {
                ver = 4;
                Array.Resize(ref utf, DataCap[4] - 2);
            }

            int dataBytes = DataCap[ver];
            int ecBytes = EcCount[ver];

            var bits = new List<int>();
            PushBits(bits, 4, 4); // Byte mode
            PushBits(bits, utf.Length, 8);
            for (int i = 0; i < utf.Length; i++) PushBits(bits, utf[i], 8);
            int term = Math.Min(4, dataBytes * 8 - bits.Count);
            PushBits(bits, 0, term);
            while (bits.Count % 8 != 0) bits.Add(0);

            var data = new byte[dataBytes];
            for (int i = 0; i < bits.Count / 8; i++)
            {
                int b = 0;
                for (int k = 0; k < 8; k++) b = (b << 1) | bits[i * 8 + k];
                data[i] = (byte)b;
            }
            int padIdx = bits.Count / 8;
            bool alt = true;
            while (padIdx < dataBytes)
            {
                data[padIdx++] = alt ? (byte)0xEC : (byte)0x11;
                alt = !alt;
            }

            byte[] ec = ReedSolomon(data, ecBytes);
            var codewords = new byte[dataBytes + ecBytes];
            Array.Copy(data, 0, codewords, 0, dataBytes);
            Array.Copy(ec, 0, codewords, dataBytes, ecBytes);

            int size = 17 + ver * 4;
            bool[,] modules = new bool[size, size];
            bool[,] isFunc = new bool[size, size];

            DrawFinder(modules, isFunc, 0, 0);
            DrawFinder(modules, isFunc, size - 7, 0);
            DrawFinder(modules, isFunc, 0, size - 7);

            for (int i = 8; i < size - 8; i++)
            {
                bool dark = (i % 2) == 0;
                SetFunc(modules, isFunc, 6, i, dark);
                SetFunc(modules, isFunc, i, 6, dark);
            }
            if (ver >= 2)
            {
                int ap = AlignPos[ver];
                for (int dr = -2; dr <= 2; dr++)
                    for (int dc = -2; dc <= 2; dc++)
                        SetFunc(modules, isFunc, ap + dr, ap + dc, Math.Max(Math.Abs(dr), Math.Abs(dc)) != 1);
            }
            SetFunc(modules, isFunc, 4 * ver + 9, 8, true); // Dark module

            // Reserve format info areas
            for (int i = 0; i < 9; i++)
            {
                if (i != 6) { isFunc[8, i] = true; isFunc[i, 8] = true; }
            }
            for (int i = 0; i < 8; i++)
            {
                isFunc[8, size - 1 - i] = true;
                if (i < 7) isFunc[size - 1 - i, 8] = true;
            }

            PlaceData(modules, isFunc, codewords, size);

            // Pick best mask (0..7)
            int bestMask = 0;
            int bestPen = int.MaxValue;
            bool[,] bestGrid = null;
            for (int mask = 0; mask < 8; mask++)
            {
                bool[,] cand = (bool[,])modules.Clone();
                ApplyMask(cand, isFunc, size, mask);
                DrawFormatInfo(cand, size, mask);
                int pen = Penalty(cand, size);
                if (pen < bestPen) { bestPen = pen; bestMask = mask; bestGrid = cand; }
            }
            return bestGrid;
        }

        private static void PushBits(List<int> list, int val, int len)
        {
            for (int i = len - 1; i >= 0; i--) list.Add((val >> i) & 1);
        }

        private static void SetFunc(bool[,] m, bool[,] f, int r, int c, bool v)
        {
            m[r, c] = v; f[r, c] = true;
        }

        private static void DrawFinder(bool[,] m, bool[,] f, int r0, int c0)
        {
            for (int dr = -1; dr <= 7; dr++)
            {
                for (int dc = -1; dc <= 7; dc++)
                {
                    int r = r0 + dr, c = c0 + dc;
                    if (r < 0 || c < 0 || r >= m.GetLength(0) || c >= m.GetLength(1)) continue;
                    int d = Math.Max(Math.Abs(dr - 3), Math.Abs(dc - 3));
                    SetFunc(m, f, r, c, d != 2 && d != 4);
                }
            }
        }

        private static void PlaceData(bool[,] m, bool[,] f, byte[] cw, int size)
        {
            int bitIdx = 0;
            int totalBits = cw.Length * 8;
            bool up = true;
            for (int right = size - 1; right >= 1; right -= 2)
            {
                if (right == 6) right = 5;
                for (int vert = 0; vert < size; vert++)
                {
                    int r = up ? (size - 1 - vert) : vert;
                    for (int j = 0; j < 2; j++)
                    {
                        int c = right - j;
                        if (f[r, c]) continue;
                        bool dark = false;
                        if (bitIdx < totalBits)
                            dark = ((cw[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1) != 0;
                        m[r, c] = dark;
                        bitIdx++;
                    }
                }
                up = !up;
            }
        }

        private static void ApplyMask(bool[,] m, bool[,] f, int size, int mask)
        {
            for (int r = 0; r < size; r++)
            {
                for (int c = 0; c < size; c++)
                {
                    if (f[r, c]) continue;
                    bool inv = false;
                    switch (mask)
                    {
                        case 0: inv = ((r + c) & 1) == 0; break;
                        case 1: inv = (r & 1) == 0; break;
                        case 2: inv = (c % 3) == 0; break;
                        case 3: inv = ((r + c) % 3) == 0; break;
                        case 4: inv = (((r / 2) + (c / 3)) & 1) == 0; break;
                        case 5: inv = ((r * c) % 2 + (r * c) % 3) == 0; break;
                        case 6: inv = (((r * c) % 2 + (r * c) % 3) & 1) == 0; break;
                        case 7: inv = (((r + c) % 2 + (r * c) % 3) & 1) == 0; break;
                    }
                    if (inv) m[r, c] = !m[r, c];
                }
            }
        }

        private static void DrawFormatInfo(bool[,] m, int size, int mask)
        {
            // ECC-L = 01
            int data = (1 << 3) | mask;
            int rem = data;
            for (int i = 0; i < 10; i++) rem = (rem << 1) ^ (((rem >> 9) & 1) * 0x537);
            int bits = ((data << 10) | rem) ^ 0x5412;

            for (int i = 0; i <= 5; i++) m[8, i] = ((bits >> (14 - i)) & 1) != 0;
            m[8, 7] = ((bits >> 8) & 1) != 0;
            m[8, 8] = ((bits >> 7) & 1) != 0;
            m[7, 8] = ((bits >> 6) & 1) != 0;
            for (int i = 9; i < 15; i++) m[14 - i, 8] = ((bits >> (14 - i)) & 1) != 0;

            for (int i = 0; i < 8; i++) m[8, size - 1 - i] = ((bits >> i) & 1) != 0;
            for (int i = 0; i < 7; i++) m[size - 1 - i, 8] = ((bits >> (14 - i)) & 1) != 0;
        }

        private static int Penalty(bool[,] m, int size)
        {
            int pen = 0;
            for (int r = 0; r < size; r++)
            {
                int run = 1;
                for (int c = 1; c < size; c++)
                {
                    if (m[r, c] == m[r, c - 1]) { run++; if (run == 5) pen += 3; else if (run > 5) pen++; }
                    else run = 1;
                }
            }
            for (int c = 0; c < size; c++)
            {
                int run = 1;
                for (int r = 1; r < size; r++)
                {
                    if (m[r, c] == m[r - 1, c]) { run++; if (run == 5) pen += 3; else if (run > 5) pen++; }
                    else run = 1;
                }
            }
            for (int r = 0; r < size - 1; r++)
                for (int c = 0; c < size - 1; c++)
                    if (m[r, c] == m[r, c + 1] && m[r, c] == m[r + 1, c] && m[r, c] == m[r + 1, c + 1]) pen += 3;
            return pen;
        }

        private static byte[] ReedSolomon(byte[] data, int ecLen)
        {
            byte[] gen = new byte[ecLen];
            gen[ecLen - 1] = 1;
            int root = 1;
            for (int i = 0; i < ecLen; i++)
            {
                for (int j = 0; j < ecLen; j++)
                {
                    gen[j] = (byte)(GfMul(gen[j], (byte)root) ^ (j + 1 < ecLen ? gen[j + 1] : 0));
                }
                root = GfMul((byte)root, 0x02);
            }

            byte[] res = new byte[ecLen];
            for (int i = 0; i < data.Length; i++)
            {
                byte factor = (byte)(data[i] ^ res[0]);
                Array.Copy(res, 1, res, 0, ecLen - 1);
                res[ecLen - 1] = 0;
                for (int j = 0; j < ecLen; j++)
                    res[j] ^= GfMul(gen[j], factor);
            }
            return res;
        }

        private static byte GfMul(byte x, byte y)
        {
            int z = 0;
            for (int i = 7; i >= 0; i--)
            {
                z = (z << 1) ^ ((z >> 7) * 0x11D);
                if (((y >> i) & 1) != 0) z ^= x;
            }
            return (byte)z;
        }
    }
}
