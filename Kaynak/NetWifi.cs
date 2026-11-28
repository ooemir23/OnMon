using System;
using System.Net.NetworkInformation;

namespace ProSystemMonitor
{
    /// <summary>Windows konum izni/bildirimini tetiklemeden (wlanapi.dll kullanmadan) aktif Wi-Fi adaptörü bilgisini okur.</summary>
    internal static class NetWifi
    {
        private static readonly object _lk = new object();
        private static DateTime _lastRead = DateTime.MinValue;
        private static string _cachedSsid = "";
        private static int _cachedSignal = -1;

        public static void Read(out string ssid, out int signalPct)
        {
            lock (_lk)
            {
                if ((DateTime.UtcNow - _lastRead).TotalSeconds < 20.0)
                {
                    ssid = _cachedSsid;
                    signalPct = _cachedSignal;
                    return;
                }
                _lastRead = DateTime.UtcNow;
                string found = "";
                try
                {
                    foreach (NetworkInterface ni in NetworkInterface.GetAllNetworkInterfaces())
                    {
                        if (ni.NetworkInterfaceType == NetworkInterfaceType.Wireless80211 && ni.OperationalStatus == OperationalStatus.Up)
                        {
                            found = ni.Name;
                            break;
                        }
                    }
                }
                catch { }
                _cachedSsid = found ?? "";
                _cachedSignal = -1;
                ssid = _cachedSsid;
                signalPct = _cachedSignal;
            }
        }
    }
}
