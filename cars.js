/* Data mobil untuk kalkulator. Semua angka perkiraan, bisa diubah user di Detail.
   BBM: P=Pertalite 10.000, X=Pertamax 16.300, T=Pertamax Turbo 20.000, D=Dexlite 24.200 (Sumut, RCTI+ 19 Nov 2026).
   ICE: [merek, model, BBM, km/liter campuran perkiraan]
   Baru: [tipe, merek, model, harga OTR Jakarta jt (media Okt-Nov 2026), kWh/100 km, porsi listrik % (PHEV), km/liter mode bensin (PHEV), wall charger jt, sumber]
   Sumber konsumsi: t=hasil tes media, k=klaim baterai/jarak x1,2 (estimasi), e=estimasi kelas mobil, u=data nolbensin */
const FUEL={P:10000,X:16300,T:20000,D:24200};
const ICE=[
['Toyota','Agya 1.2','P',15],['Toyota','Calya','P',14],['Toyota','Avanza 1.3/1.5','P',12],['Toyota','Veloz 1.5','P',11.5],['Toyota','Rush 1.5','P',10.5],
['Toyota','Raize 1.0 Turbo','X',13],['Toyota','Innova Reborn bensin 2.0','X',9],['Toyota','Innova Reborn diesel 2.4','D',12],['Toyota','Innova Zenix 2.0 bensin','X',12],
['Toyota','Innova Zenix Hybrid','X',18],['Toyota','Fortuner 2.4 diesel','D',11],['Toyota','Fortuner 2.7 bensin','X',8],['Toyota','Hilux diesel','D',11],['Toyota','Corolla Cross Hybrid','X',17],['Toyota','Camry Hybrid','X',16],['Toyota','Alphard','X',8],
['Daihatsu','Ayla 1.0','P',16],['Daihatsu','Sigra','P',14],['Daihatsu','Xenia 1.3','P',12],['Daihatsu','Terios','P',10.5],['Daihatsu','Rocky 1.2','P',13],['Daihatsu','Gran Max','P',10],
['Honda','Brio','P',15],['Honda','Mobilio','X',12],['Honda','BR-V','X',12],['Honda','WR-V','X',13],['Honda','HR-V 1.5','X',12],['Honda','City Hatchback','X',13],['Honda','Civic Turbo','X',12],['Honda','CR-V 1.5 Turbo','X',11],['Honda','Jazz','X',12],
['Mitsubishi','Xpander / Xpander Cross','X',11],['Mitsubishi','Pajero Sport diesel','D',11],['Mitsubishi','Triton diesel','D',10],['Mitsubishi','L300 diesel','D',9],
['Suzuki','Karimun Wagon R','P',15],['Suzuki','Ignis','P',15],['Suzuki','Baleno','X',14],['Suzuki','Ertiga','P',12],['Suzuki','XL7','P',11.5],['Suzuki','Fronx','X',14],['Suzuki','Carry Pick Up','P',10],['Suzuki','Jimny','X',10],
['Hyundai','Stargazer','X',11.5],['Hyundai','Creta','X',11.5],['Hyundai','Palisade diesel','D',10],
['Wuling','Confero','P',11],['Wuling','Almaz 1.5 Turbo','X',10.5],['Wuling','Cortez','X',10],
['Nissan','Livina 1.5','X',12],['Nissan','Grand Livina (lama)','P',8],['Nissan','Kicks e-Power','X',20],
['Lainnya','Sedan kecil 1.5 L (generik)','X',12],['Lainnya','SUV/MPV 2.0 L (generik)','X',9],['Lainnya','Mobil bensin besar 3.0 L ke atas (generik)','X',7]
];
const NEW=[
['ev','Jaecoo','J5 EV Standard',279.9,14.2,0,0,20,'u'],['ev','Jaecoo','J5 EV Premium',329.9,14.2,0,0,20,'u'],
['ev','BYD','Atto 1 Standard',199,13.5,0,0,20,'t'],['ev','BYD','Atto 1 Dynamic',210,13.5,0,0,20,'t'],['ev','BYD','Atto 1 Premium',245,13.5,0,0,20,'t'],
['ev','BYD','Dolphin Dynamic',369,13.1,0,0,20,'k'],['ev','BYD','Dolphin Premium',429,14.8,0,0,20,'k'],
['ev','BYD','M6 Standard 7-seater',395,15,0,0,20,'t'],['ev','BYD','M6 Superior 7-seater',435,15,0,0,20,'t'],['ev','BYD','M6 Superior Captain Seat',445,15,0,0,20,'t'],
['ev','BYD','Atto 3 Advanced Plus',415,15.1,0,0,20,'k'],['ev','BYD','Seal Premium',639,15.2,0,0,20,'k'],['ev','BYD','Seal Performance AWD',750,17.5,0,0,20,'e'],['ev','BYD','Sealion 7 Premium',879,19.7,0,0,20,'k'],
['ev','Wuling','Aira EV Standard Range',155,9.5,0,0,20,'k'],['ev','Wuling','Aira EV Long Range',175,10,0,0,20,'k'],
['ev','Wuling','Air EV Lite Standard Range',214,10.4,0,0,20,'k'],['ev','Wuling','Air EV Pro Long Range',307.5,10.7,0,0,20,'k'],
['ev','Wuling','BinguoEV Lite (baru)',289,11.5,0,0,20,'k'],['ev','Wuling','BinguoEV Pro (baru)',319,11.1,0,0,20,'k'],
['ev','Wuling','Cloud EV SE Lite',299,13.5,0,0,20,'e'],['ev','Wuling','Cloud EV Pro',443,14,0,0,20,'e'],['ev','Wuling','Darion EV',399,16,0,0,20,'e'],
['ev','VinFast','VF 3 (termasuk baterai)',230.1,10.4,0,0,20,'k'],
['ev','Geely','EX2 Pro',239.9,8,0,0,20,'t'],['ev','Geely','EX2 Max',269.9,8,0,0,20,'t'],
['ev','Seres','E1',189,10,0,0,20,'e'],['ev','Changan','Lumin',222,10,0,0,20,'e'],['ev','Changan','Nevo Q05',349,14,0,0,20,'e'],
['ev','Kia','Carens EV Air 7-seater',379,15,0,0,20,'e'],['ev','Kia','Carens EV Earth Captain Seat',432,15,0,0,20,'e'],
['ev','Chery','E5 Pure',379.9,16,0,0,20,'e'],['ev','Chery','E5 Luxury',419.9,16,0,0,20,'e'],['ev','Chery','J6 RWD',565.5,17,0,0,20,'e'],['ev','Chery','J6 iWD',630.5,18,0,0,20,'e'],
['ev','MG','4 EV Magnify',405,15,0,0,20,'e'],['ev','MG','4 EV Magnify Max',419,15,0,0,20,'e'],
['ev','AION','Y Plus Exclusive',419,14.5,0,0,20,'e'],['ev','AION','Y Plus Premium',479,14.5,0,0,20,'e'],['ev','AION','V Exclusive',499,17,0,0,20,'e'],['ev','AION','Hyptec HT Premium',755,18,0,0,20,'e'],
['ev','Deepal','S05 BEV Plus',529,15.5,0,0,20,'e'],['ev','Deepal','S07',629,17,0,0,20,'e'],
['ev','Hyundai','Kona Electric',565.3,15.5,0,0,20,'e'],['ev','Hyundai','IONIQ 5 Prime Standard Range',809,17,0,0,20,'e'],
['ev','XPeng','G6 Pro',679,17.5,0,0,20,'e'],['ev','XPeng','X9 Standard',1140,20,0,0,20,'e'],['ev','XPeng','G9L Ultra AWD',1289,21,0,0,20,'e'],
['phev','BYD','M6 DM Classic Standard',298,16,70,15,10,'e'],['phev','BYD','M6 DM Classic Dynamic',318,16,70,15,10,'e'],['phev','BYD','M6 DM Cross Advanced',360,16,70,15,10,'e'],['phev','BYD','M6 DM Cross Superior',380,16,70,15,10,'e'],['phev','BYD','M6 DM Cross Superior Captain',390,16,70,15,10,'e'],
['phev','Chery','Tiggo 8 CSH Comfort FWD',449.9,17,70,14,10,'e'],['phev','Chery','Tiggo 8 CSH Premium FWD',519.9,17,70,14,10,'e'],['phev','Chery','Tiggo 8 CSH AWD',569.9,17,70,13,10,'e'],['phev','Chery','Tiggo 9 CSH AWD',739.9,19,70,12,10,'e'],
['phev','Jaecoo','J7 SHS Premium',509.9,17,70,14,10,'e'],['phev','Jaecoo','J8 SHS Premium',828,19,70,12,10,'e'],
['phev','Wuling','Darion PHEV CE',449,17,70,14,10,'e'],['phev','Wuling','Darion PHEV EX',499,17,70,14,10,'e'],['phev','Wuling','Eksion PHEV CE',449,17,70,14,10,'e'],['phev','Wuling','Eksion PHEV EX',499,17,70,14,10,'e'],
['phev','Geely','Starray EM-i',499,17,70,15,10,'e'],['phev','Jetour','T1 i-DM',558,18,70,13,10,'e'],['phev','Lepas','L8',589,18,70,13,10,'e']
];
const SRC={u:'data nolbensin (J5 diukur langsung)',t:'hasil tes media',k:'estimasi dari klaim baterai dan jarak x1,2',e:'estimasi kelas mobil'};
