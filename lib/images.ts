/*
  On-brand product imagery. The footwear/apparel shots are the exact
  cinematic assets from the approved mockups (Google-hosted, currently
  serving). Electronics/home use Unsplash. Every <SmartImage> falls back
  to a deterministic photo on error, so the pitch never shows a gray box.
*/

const G = "https://lh3.googleusercontent.com/aida-public/";

export const IMG = {
  // Footwear
  runnerCobalt:
    G +
    "AB6AXuAv-iUh0p0FbuDh0En5_HZ2F_1g0FZq3mO0HBv1vLNOxR3e7L79qT9JB3ThRlR_QxwDWk5gVMmjAAIFN3J2OUD8B3kUlkxmfqDjpyk7qvaHyG4hO1FvvEH1BgPqdGNBlCqzcK7C2wZOc0-oUeel0ZNibG8bwo-17Nse72xkHNsgt2My5RfLWkADKoo_Nen_Cz9FrRsdFuQyzM1BMDfM86zkwcTfVsnCczFHzz5IWg0wY-M6A2jp8DMXNZGFz_guMGn0HMYh-vXezB4",
  runnerCharcoal:
    G +
    "AB6AXuBEJ2CRtb3g61WMXxAk8qlJRf_5oUk6Yaw1PJS1PBS9FlMOXQlvW6eu6272G2iju8abqwCMtH-N0QnKBx5PmABUYA3Tf3kvngjS6DUUkONqmAYOzGoIygzJN9hDLp_FOBS8Pd-nYZSCnfSsPaCnCkaUv8AYk9qiAM_zDqN7t__hZZTwv_2ZMqw8Rcw2QJBvqJuSN0sQp2bIEbTejbqs4srUxHgYRg4Xot6bwAfg15CfJzdxQd2uSmomiTnSwAmM3mlAs6eWGWpX8h4",
  runnerElectric:
    G +
    "AB6AXuCqPsukgb5NnF2TN7mluD_31HUilzma9Mbs6l6wWiLjtrtEaAe_BYMMEcGItR935-438q0NC_nHnOYmgL788Mxih1zAtuy6lGP2VZ54caBCdX76R6FpTRe3zGW42OXV6oAhMZJxhR7IxFlhW-peXNuB4ED-kixu1wBJcIgjKbWdnv9no2exkOMhQFmacXrRUC_xC7LIvP0R3DBEfDthRLdcW4YAIQJ7uwKCkfOSUNen-X58VKnpNkTZrRmCq19lU2zk_86J4S5hcUI",
  runnerBone:
    G +
    "AB6AXuD1vwbWOl-MhA-9vu5d3uDz_mTquF0XStPz8lyVNOGsWmSH0mrPU8iFqBTb1o6vSrnNxQlFT4PHYd1r2jKuHAjIAtlWSvZnmA2cLyJX-sYIS7fZ6zlccIBR8I3Dj_4-OD4nLhxgjyKzeQ8jQ2iLx2emWWhNEC8QBkzznWsc7uiss1bkVUQ-GhQNNkRiPxo2uK1XufEjXLgrI9RYbnJfAExzkuBlVHhjrCNlhgtaWA7eUheQpTdsw6A_v5CFlxE8yS75cr9Wcl7kJ7c",
  runnerLimited:
    G +
    "AB6AXuCQAxdNltGYLXlzwcduZXazxicf2WgGiIVSxELesjdLeuFKM3VE68hzLaaXxlDFah9MvFFbkoyZuKh0NrHE0KIaiMXUJZPF730Px9PZPgHCH96ew0RJ9vzbeK_l-KdS-vottl3ss1nUxEkw5nzrz-e4Zd-7YkUulX_jpgJXDXnnBQjnrc36BCCPiaA2fYmA0O0TsO2EhXLNkLdISVBrJvANmLqkX3fUbNMx3KXAuLjNf-qUOWiXkcwVKNTSvLg15cZOMAICHEc4W1Y",
  runnerCyberEd:
    G +
    "AB6AXuALpT2LYO6p8wmnZAaZj9P6bLuKqmLJ4Z4jL3GZZg9NhUCKUMDh8KNHMtGpW_sZhe041wg3fO-j5J_Mron6dejL__eveX0e8vbvzjeYHsZtpaI5m5xP-gep9073vCWJ_C-beQWel_CD9qgkemOVCaDGwrYCSm6Fdfyn55gglg9Ol_B-kt-XqGa739lv67_GqBgTLw56EKGWlI9M0QZRm96IgrPxODEMRwq3GqShiCWKba31mDmzqag2CwOVlhuv5HObJY3VZV5zoNQ",
  runnerBlackLeather:
    G +
    "AB6AXuAWWim03YGQwueZkNPtledNVt7Cyw2J89N9GY8QTREDXB6781FFskKr_sxwLnxa4kRbqoFrp7mEqFzboE9RuoTLeRij8OwZyyEXOxONWnovR5SyfeRxMvPyy5dcH_YduUBHzCQQYR3i07h6bpPfzxTzTENOf2XZiyMt5wah6LskuTDzyXHAn3pYDTBur3pGRYSc2GITM5SVA0fH-NYcvisPgGurLMZFNXdGGwCw8VzoJfCPK3LmwhfYPDi_qRTJYOxB53nJJ1FLM_Y",

  // Apparel
  shorts:
    G +
    "AB6AXuAjOxnbM1W4kPQfiP93RFJgnK39fpEko4PrPcYX3Z2_YmRzBfwodjyEheeBbnbvrfNOPBZ2oQNDTGzork8upUkM4W6vRvnB4rf7QzEochhC0kN5Te_cZKSz43kNdpRTllwWNL52R2TBZ0QhB-cchAkOu0-N5PNn5nBrcWdLLjKOjnsV0vlxqBWIV_15s6ULlFsog6wdvOkcbCXrc6VLKHC935A56ZIO1TrZOl7OCwQMJw4qigBrcs33izsjFqYnLnljDq31GZigEmQ",
  jacket:
    G +
    "AB6AXuD5o7BghkRyB0W0bjshtOajEnMQsm5huo3t9DtDO7UegXI9bwVOWPxldzyP9fhl_2eRQOHrZokxk_W48ctNhgv3jsGffpT7HH2sFvBo9JNd0Hf1rmT8uj39fnLJXuWRzovGvqYl6e3AC-dX3uQifLv1wcU_M_dL1tqYTEX60iRxbwY3UZNlKH3G40tJ1uaOm4YYe0YPEcIPiQHf8uGqGx2VSwrTz7xGZr5lhVk1M8iyFLCy84JarjjjSeEJpVYZBNSI3Ug2t7jolxc",
  vest:
    G +
    "AB6AXuDN_9kUthnvlzbwAJB7DOn_x00Dkcst34Je0sh3GkxdXSXxdL_tfZfHMqI56OReZ8RyfvlZyJbEEl7yQHfKkkfa8BdE1D5OvnQ7mntqSORjX69OvOTgYhQPwl_-CwXd1LA9hAbsthCZ2lCuQVfFrlLWKiBt5TLisKc77YbkRjca7YFNoEt30PH1GK2UEWNzGD8TIkS8cEYCYkvXa9YQ5MPs_7xvsII_DiX-AzaPh3pYXw9l923ywBnJmcpqwGdC6lytUHxIMWSUEeM",
  leggings:
    G +
    "AB6AXuCHFr2qkYVDlcbe_3sT3PnCwKfNuLVc7XCyYISYK0dkfP-21xnjyES-vNo8jrHrRshD1oUmmSIrmQg7-RSJD22XUnxugNmsbAjAStX4a7D3Vm7EXVJnFvxU5yhDK9UPoGrj3Wm7pwxKWGp-9pqEh4338ohZnx_gwV5DnEpdbm-kgFI3PfJfkcu37Vl8e98zvHKE8uz9ARWCZOHDXBBQPOEkhK2Pks6jyvcOr6mG3QU3wLFXMJSe4Lz_L4IUByxy-LkVR12bWL6O8bM",

  // Electronics
  tracker:
    G +
    "AB6AXuBzk05ltjyt6dzrSj-jkgpRNW8tOcecgfYIcBWwg1vsSzolmHcLGWOtBw6hHnX6ClttdPMq3Qg-So3hVd25-hPHARladjzwitsgIkX5oFK8hu4HiaIeAd_Y4hcimTGCJeuAJ9PWTuVgHOagTzZYVGVScPTEg_IhxmC0HUOclm-OsohiQtmp5D3cEtjCnmzeQiiy8R1I2Lfb-64XZHbsj5RmLDVnSBNU46wQX2jnzatAzze09ttCLkRLcySo6hk4oQ3QwUnYDS-A-ZQ",
  earbuds:
    "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1200&auto=format&fit=crop",
  headphones:
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop",
  smartwatch:
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
  speaker:
    "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=1200&auto=format&fit=crop",

  // Home
  lamp: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1200&auto=format&fit=crop",
  chair:
    "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1200&auto=format&fit=crop",
  candle:
    "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?q=80&w=1200&auto=format&fit=crop",
  diffuser:
    "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=1200&auto=format&fit=crop",
} as const;
