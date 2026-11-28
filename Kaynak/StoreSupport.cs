using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Windows.Forms;

namespace ProSystemMonitor
{
    internal enum DistributionChannel
    {
        Standalone,
        MicrosoftStore,
        Steam
    }

    /// <summary>Microsoft Store, Steam ve bağış/destek bağlantıları için dağıtım kanalı ve mağaza altyapısı.</summary>
    internal static class StoreSupport
    {
        public const string StorePrice = "$4.99";

        // Mağaza ve destek bağlantıları yayınlandığında buradaki sabitleri doldurun:
        public const string MicrosoftStoreProductId = "";
        public const string SteamAppId = "";
        public const string BuyMeACoffeeUrl = "";
        public const string GitHubRepoUrl = "https://github.com/ooemir23/OnMon";

        [DllImport("kernel32.dll", CharSet = CharSet.Unicode)]
        private static extern int GetCurrentPackageFullName(ref uint packageFullNameLength, StringBuilder packageFullName);

        private static DistributionChannel? _cached;

        public static DistributionChannel Channel
        {
            get
            {
                if (_cached.HasValue) return _cached.Value;
                _cached = DetectChannel();
                return _cached.Value;
            }
        }

        private static DistributionChannel DetectChannel()
        {
            try
            {
                uint len = 0;
                int rc = GetCurrentPackageFullName(ref len, null);
                if (rc == 0 || rc == 122) return DistributionChannel.MicrosoftStore;
            }
            catch { }

            try
            {
                string envId = Environment.GetEnvironmentVariable("SteamAppId");
                if (!string.IsNullOrEmpty(envId)) return DistributionChannel.Steam;
                string appIdFile = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "steam_appid.txt");
                if (File.Exists(appIdFile)) return DistributionChannel.Steam;
            }
            catch { }

            return DistributionChannel.Standalone;
        }

        public static bool IsStoreManaged
        {
            get { return Channel == DistributionChannel.MicrosoftStore || Channel == DistributionChannel.Steam; }
        }

        public static string ChannelLabel
        {
            get
            {
                switch (Channel)
                {
                    case DistributionChannel.MicrosoftStore: return "Microsoft Store";
                    case DistributionChannel.Steam: return "Steam";
                    default: return L.T("Bağımsız (GitHub)", "Standalone (GitHub)");
                }
            }
        }

        public static bool HasMsStore { get { return !string.IsNullOrEmpty(MicrosoftStoreProductId); } }
        public static bool HasSteam { get { return !string.IsNullOrEmpty(SteamAppId); } }
        public static bool HasCoffee { get { return !string.IsNullOrEmpty(BuyMeACoffeeUrl); } }

        public static string MicrosoftStoreUrl
        {
            get { return HasMsStore ? "ms-windows-store://pdp/?productid=" + MicrosoftStoreProductId : ""; }
        }

        public static string SteamStoreUrl
        {
            get { return HasSteam ? "https://store.steampowered.com/app/" + SteamAppId : ""; }
        }

        public static void OpenUrl(string url)
        {
            if (string.IsNullOrEmpty(url)) return;
            try { Process.Start(new ProcessStartInfo(url) { UseShellExecute = true }); }
            catch { }
        }
    }

    /// <summary>Free / Pro ($4.99 Steam &amp; MS Store veya lisans anahtarı) sürüm yöneticisi.</summary>
    internal static class LicenseManager
    {
        private static bool? _proCached;

        private static string KeyPath
        {
            get { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "ProSystemMonitor", "license.key"); }
        }

        public static bool IsPro
        {
            get
            {
                if (StoreSupport.IsStoreManaged) return true;
                if (_proCached.HasValue) return _proCached.Value;
                bool ok = false;
                try
                {
                    if (File.Exists(KeyPath))
                        ok = ValidateKey(File.ReadAllText(KeyPath, Encoding.UTF8));
                }
                catch { }
                _proCached = ok;
                return ok;
            }
        }

        public static string TierLabel
        {
            get { return IsPro ? "OnMon PRO" : "OnMon Free"; }
        }

        public static bool IsFreeLayout(string id)
        {
            if (string.IsNullOrEmpty(id)) return false;
            string s = id.ToLowerInvariant();
            return s == "classic" || s == "bento" || s == "zen" || s == "hud";
        }

        public static bool IsFreeTheme(string id)
        {
            if (string.IsNullOrEmpty(id)) return false;
            string s = id.ToLowerInvariant();
            return s == "rog" || s == "frost" || s == "nzxt" || s == "oled";
        }

        public static bool ValidateKey(string rawKey)
        {
            if (string.IsNullOrEmpty(rawKey)) return false;
            string k = rawKey.Trim().ToUpperInvariant();
            string[] parts = k.Split('-');
            if (parts.Length != 4 || parts[0] != "ONMON" || parts[1] != "PRO") return false;
            if (parts[2].Length != 4 || parts[3].Length != 4) return false;
            string expected = ComputeSuffix(parts[2]);
            return string.Equals(parts[3], expected, StringComparison.OrdinalIgnoreCase);
        }

        private static string ComputeSuffix(string token)
        {
            using (var sha = SHA256.Create())
            {
                byte[] hash = sha.ComputeHash(Encoding.UTF8.GetBytes("ONMON-PRO-V1:" + token));
                return BitConverter.ToString(hash, 0, 2).Replace("-", "").ToUpperInvariant();
            }
        }

        public static bool TryActivate(string rawKey)
        {
            if (!ValidateKey(rawKey)) return false;
            try
            {
                Directory.CreateDirectory(Path.GetDirectoryName(KeyPath));
                File.WriteAllText(KeyPath, rawKey.Trim().ToUpperInvariant(), new UTF8Encoding(false));
                _proCached = true;
                return true;
            }
            catch { return false; }
        }

        public static bool RequirePro(IWin32Window owner, string featureName)
        {
            if (IsPro) return true;
            using (var dlg = new ProUpgradeModal(featureName))
            {
                dlg.ShowDialog(owner);
            }
            return IsPro;
        }
    }

    internal sealed class ProUpgradeModal : Form
    {
        public ProUpgradeModal(string featureName)
        {
            ModernUi.ApplyDarkTitleBar(this);
            FormBorderStyle = FormBorderStyle.FixedDialog;
            MaximizeBox = false;
            MinimizeBox = false;
            TopMost = true;
            StartPosition = FormStartPosition.CenterParent;
            ClientSize = new Size(520, 424);
            BackColor = ModernColors.CanvasBg;
            ForeColor = ModernColors.Text;
            Font = new Font("Segoe UI", 9.5f);
            Text = L.T("OnMon PRO — Tek Seferlik $4.99", "OnMon PRO — $4.99 One-Time");
            try { Icon = Program.TrayIcon(); } catch { }

            Color acc = Color.FromArgb(245, 158, 11);

            var hdr = new Panel { Dock = DockStyle.Top, Height = 84, BackColor = ModernColors.SidebarBg };
            hdr.Paint += delegate (object s, PaintEventArgs e)
            {
                using (var pn = new Pen(ModernColors.Border)) e.Graphics.DrawLine(pn, 0, hdr.Height - 1, hdr.Width, hdr.Height - 1);
            };
            hdr.Controls.Add(new Label
            {
                Left = 22, Top = 12, Width = 476, Height = 20,
                Text = L.T("PRO ÖZELLİK · ABONELİK YOK", "PRO FEATURE · NO SUBSCRIPTION"),
                ForeColor = acc, Font = new Font("Segoe UI", 8.5f, FontStyle.Bold), BackColor = ModernColors.SidebarBg
            });
            hdr.Controls.Add(new Label
            {
                Left = 22, Top = 34, Width = 476, Height = 30,
                Text = string.IsNullOrEmpty(featureName) ? "OnMon PRO (" + StoreSupport.StorePrice + ")" : featureName + " — OnMon PRO",
                ForeColor = ModernColors.Text, Font = new Font("Segoe UI", 13f, FontStyle.Bold), BackColor = ModernColors.SidebarBg
            });
            Controls.Add(hdr);

            var cList = new ModernCard { Left = 20, Top = 98, Width = 480, Height = 148 };
            cList.Controls.Add(new Label
            {
                Left = 16, Top = 12, Width = 448, Height = 124,
                ForeColor = ModernColors.Dim, BackColor = ModernColors.CardBg, Font = new Font("Segoe UI", 9f),
                Text = L.T(
                    "• 🎨 Düzen Stüdyosu (görsel editör) & sınırsız özel şablon (.onmon)\r\n" +
                    "• ⊞ 21+ Tema, 14+ Hazır Düzen & Topluluk Galerisi\r\n" +
                    "• 📱 Telefon / Tablet 2. Ekran (LAN + QR) & OBS Yayıncı Overlay\r\n" +
                    "• ⚡ Oyun otomatik ses profili, Gece Modu & Canlı Sıcaklık Tepsisi\r\n" +
                    "• 💾 CSV Oturum Dışa Aktarma & Tam Yedekleme (.onmonbak)",
                    "• 🎨 Layout Studio (visual editor) & custom .onmon templates\r\n" +
                    "• ⊞ 21+ Themes, 14+ Layouts & Community Gallery\r\n" +
                    "• 📱 Phone / Tablet 2nd Screen (LAN + QR) & OBS Overlay\r\n" +
                    "• ⚡ Game Auto Audio Profile, Night Mode & Live Temp Tray Icon\r\n" +
                    "• 💾 CSV Session Export & Full Backup (.onmonbak)")
            });
            Controls.Add(cList);

            var bSteam = new ModernButton
            {
                Left = 20, Top = 260, Width = 152, Height = 34, Variant = ModernButtonVariant.Primary, AccentColor = acc,
                Text = StoreSupport.HasSteam ? "Steam (" + StoreSupport.StorePrice + ")" : L.T("Steam ($4.99 · Yakında)", "Steam ($4.99 · Soon)"),
                Enabled = StoreSupport.HasSteam
            };
            bSteam.Click += delegate { StoreSupport.OpenUrl(StoreSupport.SteamStoreUrl); };

            var bMs = new ModernButton
            {
                Left = 180, Top = 260, Width = 176, Height = 34, Variant = ModernButtonVariant.Secondary, AccentColor = acc,
                Text = StoreSupport.HasMsStore ? "MS Store (" + StoreSupport.StorePrice + ")" : L.T("MS Store ($4.99 · Yakında)", "MS Store ($4.99 · Soon)"),
                Enabled = StoreSupport.HasMsStore
            };
            bMs.Click += delegate { StoreSupport.OpenUrl(StoreSupport.MicrosoftStoreUrl); };

            var bCof = new ModernButton
            {
                Left = 364, Top = 260, Width = 136, Height = 34, Variant = ModernButtonVariant.Secondary, AccentColor = acc,
                Text = StoreSupport.HasCoffee ? L.T("☕ Kahve Ismarla", "☕ Buy Coffee") : L.T("☕ Kahve (Yakında)", "☕ Coffee (Soon)"),
                Enabled = StoreSupport.HasCoffee
            };
            bCof.Click += delegate { StoreSupport.OpenUrl(StoreSupport.BuyMeACoffeeUrl); };

            Controls.Add(bSteam); Controls.Add(bMs); Controls.Add(bCof);

            var cKey = new ModernCard { Left = 20, Top = 308, Width = 480, Height = 64 };
            cKey.Controls.Add(new Label
            {
                Left = 14, Top = 6, Width = 450, Height = 18,
                Text = L.T("Lisans Anahtarı ile Etkinleştir (ONMON-PRO-XXXX-YYYY):", "Activate with License Key (ONMON-PRO-XXXX-YYYY):"),
                ForeColor = ModernColors.Dim, BackColor = ModernColors.CardBg, Font = new Font("Segoe UI", 8.2f)
            });
            var tbKey = new TextBox
            {
                Left = 14, Top = 28, Width = 320, BackColor = ModernColors.InputBg, ForeColor = ModernColors.Text,
                BorderStyle = BorderStyle.FixedSingle, Font = new Font("Consolas", 9.5f)
            };
            var bAct = new ModernButton
            {
                Left = 344, Top = 25, Width = 122, Height = 28, Variant = ModernButtonVariant.Primary, AccentColor = acc,
                Text = L.T("Etkinleştir", "Activate")
            };
            bAct.Click += delegate
            {
                if (LicenseManager.TryActivate(tbKey.Text))
                {
                    MessageBox.Show(this, L.T("OnMon PRO etkinleştirildi! Teşekkür ederiz.", "OnMon PRO activated! Thank you."), "OnMon", MessageBoxButtons.OK, MessageBoxIcon.Information);
                    DialogResult = DialogResult.OK;
                    Close();
                }
                else
                {
                    MessageBox.Show(this, L.T("Geçersiz lisans anahtarı.", "Invalid license key."), "OnMon", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                }
            };
            cKey.Controls.Add(tbKey); cKey.Controls.Add(bAct);
            Controls.Add(cKey);

            var lblNote = new Label
            {
                Left = 20, Top = 382, Width = 480, Height = 24,
                Text = L.T("Temel donanım izleme, sensörler, Mini HUD ve temel şablonlar her zaman ücretsizdir.", "Core hardware monitoring, sensors, Mini HUD and starter presets are always free."),
                ForeColor = ModernColors.Muted, Font = new Font("Segoe UI", 8.2f)
            };
            Controls.Add(lblNote);
        }
    }
}
