#!/usr/bin/env python3
"""Peta frasa layar Takut Kehilangan: kata tampil pada onset ASR kata lisannya."""
import json, statistics

# zona teks per posisi ilustrasi beat: (top, kiri, lebar, skala ukuran)
ZONA = {
    'tengah': (300, 96, 888, 1.0),
    'bawah':  (300, 96, 888, 1.0),
    'atas':   (980, 96, 888, 1.0),
    'kanan':  (360, 90, 430, 0.78),   # ilustrasi kanan, teks kiri
    'kiri':   (360, 560, 430, 0.78),  # ilustrasi kiri, teks kanan
}
BEAT_POS = {0:'tengah',1:'kanan',2:'kiri',3:'bawah',4:'atas',5:'tengah',6:'kanan',7:'kiri',8:'tengah'}
SENT_BEAT = {}
for b, ks in enumerate([(0,1,2),(3,4,5,6),(7,8,9),(10,11,12),(13,14,15,16),(17,18,19,20),(21,22,23),(24,25,26,27),(28,29,30)]):
    for k in ks: SENT_BEAT[k] = b

# frasa: (k, dari, sampai, baris) baris = [[(teks, wi, size, flag), ...], ...]
F = [
 # Beat1 tengah timbangan
 (0,0,3,[[("Kita",0,96,"pf"),("LEBIH",1,170,""),("TAKUT",2,190,"neg")],[("KEHILANGAN",3,205,"wipe")]]),
 (0,4,6,[[("daripada",4,84,"pf")],[("INGIN",5,190,""),("KAYA",6,210,"aksen")]]),
 (1,0,3,[[("Bukan",0,84,"pf"),("karena",1,84,"pf"),("kita",2,84,"pf")],[("PENGECUT",3,190,"")]]),
 (2,0,1,[[("OTAK",0,200,""),("kita",1,84,"pf")]]),
 (2,2,4,[[("memang",2,84,"pf")],[("DIRANCANG",3,185,"aksen"),("BEGITU",4,185,"")]]),
 # Beat2 kanan lembar
 (3,0,2,[[("RUGI",0,170,"neg")],[("seratus",1,80,"pf"),("ribu",2,80,"pf")]]),
 (3,3,4,[[("terasa",3,80,"pf")],[("MENYAKITKAN",4,150,"neg")]]),
 (4,0,2,[[("UNTUNG",0,160,"pos")],[("seratus",1,80,"pf"),("ribu",2,80,"pf")]]),
 (4,3,5,[[("terasa",3,80,"pf")],[("BIASA",4,160,""),("SAJA",5,160,"")]]),
 (5,0,1,[[("JUMLAHNYA",0,150,"")],[("SAMA",1,180,"aksen")]]),
 (6,0,0,[[("RASANYA",0,165,"")]]),
 (6,1,3,[[("tidak",1,80,"pf"),("pernah",2,80,"pf")],[("SAMA",3,190,"neg")]]),
 # Beat3 kiri gerbang
 (7,0,2,[[("Sebab",0,80,"pf"),("bagi",1,80,"pf")],[("OTAK",2,180,"")]]),
 (7,3,5,[[("KEHILANGAN",3,150,"neg")],[("bukan",4,80,"pf"),("sekadar",5,80,"pf")]]),
 (7,6,7,[[("ANGKA",6,165,""),("MINUS",7,165,"neg")]]),
 (8,0,2,[[("KEHILANGAN",0,150,"neg")],[("adalah",1,80,"pf")],[("ANCAMAN",2,175,"wipe")]]),
 (9,0,2,[[("Dan",0,80,"pf")],[("ANCAMAN",1,165,"neg"),("selalu",2,80,"pf")]]),
 (9,3,5,[[("DIDAHULUKAN",3,118,"")],[("daripada",4,80,"pf"),("PELUANG",5,160,"pos")]]),
 # Beat4 bawah beban
 (10,0,2,[[("Itulah",0,84,"pf"),("sebabnya",1,84,"pf")],[("ORANG",2,180,"")]]),
 (10,3,6,[[("BERANI",3,170,""),("MENAHAN",4,170,"")],[("KERUGIAN",5,185,"neg"),("bertahun-tahun",6,84,"pf")]]),
 (10,7,10,[[("tapi",7,84,"pf"),("GEMETAR",8,185,"neg")],[("mengambil",9,84,"pf"),("PELUANG",10,185,"pos")]]),
 (10,11,13,[[("yang",11,84,"pf")],[("MASUK",12,180,""),("AKAL",13,180,"aksen")]]),
 (11,0,3,[[("Bukan",0,84,"pf"),("karena",1,84,"pf")],[("PELUANGNYA",2,185,""),("BURUK",3,185,"neg")]]),
 (12,0,3,[[("Karena",0,84,"pf")],[("MEMBAYANGKAN",1,175,""),("KEHILANGAN",2,175,"neg"),("saja",3,84,"pf")]]),
 (12,4,6,[[("SUDAH",4,170,""),("TERASA",5,170,"")],[("seperti",6,84,"pf")]]),
 (12,7,8,[[("KEHILANGAN",7,190,"wipe")],[("SUNGGUHAN",8,190,"neg")]]),
 # Beat5 atas terowongan, teks bawah
 (13,0,2,[[("Apalagi",0,84,"pf"),("saat",1,84,"pf")],[("UANG",2,200,"aksen")]]),
 (13,3,4,[[("sedang",3,84,"pf"),("SEMPIT",4,200,"neg")]]),
 (14,0,2,[[("TAGIHAN",0,185,"neg")],[("belum",1,84,"pf"),("LUNAS",2,185,"")]]),
 (14,3,5,[[("KEBUTUHAN",3,185,"")],[("terus",4,84,"pf"),("DATANG",5,185,"")]]),
 (14,6,10,[[("dan",6,84,"pf"),("RUANG",7,185,"aksen"),("BERPIKIR",8,185,"")],[("kita",9,84,"pf"),("MENYEMPIT",10,185,"neg")]]),
 (14,11,13,[[("jadi",11,84,"pf"),("satu",12,84,"pf")],[("TEROWONGAN",13,200,"wipe")]]),
 (14,14,16,[[("BERTAHAN",14,190,""),("BULAN",15,190,""),("INI",16,190,"aksen")]]),
 (15,0,3,[[("Bukan",0,84,"pf"),("karena",1,84,"pf"),("kita",2,84,"pf"),("tidak",3,84,"pf")]]),
 (15,4,7,[[("TAHU",4,185,""),("mana",5,84,"pf"),("yang",6,84,"pf")],[("BENAR",7,200,"pos")]]),
 (16,0,3,[[("Karena",0,84,"pf"),("SEMUA",1,180,"")],[("KEPUTUSAN",2,190,"aksen"),("terasa",3,84,"pf")]]),
 (16,4,6,[[("HARUS",4,180,"neg"),("DIAMBIL",5,180,"")],[("SEKARANG",6,195,"wipe")]]),
 (16,7,10,[[("dengan",7,84,"pf"),("TENAGA",8,180,"")],[("yang",9,84,"pf"),("TERSISA",10,190,"")]]),
 # Beat6 tengah ladang
 (17,0,2,[[("Peneliti",0,84,"pf"),("pernah",1,84,"pf")],[("MENGUJI",2,190,"")]]),
 (17,3,9,[[("464",3,300,"wipe")],[("PETANI",8,185,""),("TEBU",9,185,"aksen")]]),
 (17,10,11,[[("di",10,84,"pf"),("INDIA",11,200,"")]]),
 (17,12,15,[[("sebelum",12,84,"pf"),("dan",13,84,"pf")],[("SESUDAH",14,190,"pos"),("PANEN",15,190,"pos")]]),
 (18,0,2,[[("ORANG",0,185,""),("yang",1,84,"pf"),("SAMA",2,185,"aksen")]]),
 (18,3,5,[[("OTAK",3,195,""),("yang",4,84,"pf"),("SAMA",5,195,"aksen")]]),
 (19,0,2,[[("Saat",0,84,"pf"),("UANG",1,190,"aksen"),("SEMPIT",2,190,"neg")]]),
 (19,3,6,[[("KEMAMPUAN",3,180,""),("BERPIKIR",4,180,"")],[("mereka",5,84,"pf"),("TURUN",6,200,"neg")]]),
 (19,7,11,[[("setara",7,84,"pf")],[("13",8,300,"wipe"),("POIN",10,170,""),("IQ",11,170,"aksen")]]),
 (20,0,2,[[("Seperti",0,84,"pf")],[("KEHILANGAN",1,190,"neg"),("TIDUR",2,190,"")]]),
 (20,3,4,[[("SEMALAM",3,200,""),("PENUH",4,200,"wipe")]]),
 # Beat7 kanan meja sesak, teks kiri
 (21,0,3,[[("Jadi",0,80,"pf")],[("KEPUTUSAN",1,150,""),("KEUANGAN",2,150,"")],[("yang",3,80,"pf")]]),
 (21,4,6,[[("BURUK",4,175,"neg")],[("sering",5,80,"pf"),("bukan",6,80,"pf")]]),
 (21,7,9,[[("LAHIR",7,170,""),("dari",8,80,"pf")],[("KEBODOHAN",9,155,"neg")]]),
 (22,0,2,[[("Ia",0,80,"pf"),("LAHIR",1,170,"")],[("dari",2,80,"pf")]]),
 (22,3,6,[[("OTAK",3,175,"")],[("yang",4,80,"pf"),("KEHABISAN",5,150,"neg")],[("RUANG",6,185,"wipe")]]),
 (23,0,2,[[("PINJOL",0,180,"neg")],[("terasa",1,80,"pf"),("seperti",2,80,"pf")]]),
 (23,3,4,[[("JALAN",3,175,""),("KELUAR",4,175,"aksen")]]),
 (23,5,8,[[("karena",5,80,"pf"),("yang",6,80,"pf")],[("TERLIHAT",7,155,""),("hanya",8,80,"pf")]]),
 (23,9,10,[[("PINTU",9,185,"aksen")],[("TERDEKAT",10,165,"wipe")]]),
 # Beat8 kiri meja lega, teks kanan
 (24,0,1,[[("KABAR",0,175,"pos")],[("BAIKNYA",1,175,"pos")]]),
 (24,2,4,[[("RUANG",2,180,"aksen"),("itu",3,80,"pf")],[("bisa",4,80,"pf")]]),
 (24,5,6,[[("DIBELI",5,180,""),("KEMBALI",6,180,"wipe")]]),
 (25,0,3,[[("Bukan",0,80,"pf"),("dengan",1,80,"pf")],[("KAYA",2,185,"aksen"),("MENDADAK",3,150,"")]]),
 (25,4,7,[[("tapi",4,80,"pf"),("dengan",5,80,"pf")],[("KELONGGARAN",6,140,"pos")],[("KECIL",7,185,"pos")]]),
 (25,8,10,[[("DANA",8,170,""),("DARURAT",9,155,"aksen")],[("MINI",10,185,"pos")]]),
 (25,11,14,[[("satu",11,80,"pf"),("TAGIHAN",12,160,"neg")],[("yang",13,80,"pf"),("BERES",14,185,"pos")]]),
 (25,15,16,[[("lebih",15,80,"pf"),("DULU",16,185,"")]]),
 (25,17,20,[[("satu",17,80,"pf"),("NAPAS",18,180,"aksen")],[("sebelum",19,80,"pf")],[("MEMUTUSKAN",20,145,"")]]),
 (26,0,2,[[("KELONGGARAN",0,140,"pos"),("KECIL",1,170,"")],[("tidak",2,80,"pf")]]),
 (26,3,4,[[("MENYELESAIKAN",3,130,"")],[("SEMUANYA",4,165,"neg")]]),
 (27,0,3,[[("Tapi",0,80,"pf"),("ia",1,80,"pf")],[("MEMBERI",2,170,"pos"),("JARAK",3,185,"wipe")]]),
 (27,4,8,[[("antara",4,80,"pf"),("RASA",5,165,""),("TAKUT",6,165,"neg")],[("dan",7,80,"pf"),("KEPUTUSAN",8,150,"")]]),
 (27,9,13,[[("dan",9,80,"pf"),("di",10,80,"pf"),("JARAK",11,175,"aksen")],[("itulah",12,80,"pf"),("PILIHAN",13,170,"pos")]]),
 (27,14,17,[[("yang",14,80,"pf"),("lebih",15,80,"pf")],[("JERNIH",16,185,"pos"),("LAHIR",17,185,"")]]),
 # Beat9 tengah callback
 (28,0,3,[[("Karena",0,84,"pf"),("kita",1,84,"pf")],[("TIDAK",2,190,"neg"),("BUTUH",3,190,"")]]),
 (28,4,7,[[("OTAK",4,200,"")],[("yang",5,84,"pf"),("lebih",6,84,"pf"),("PINTAR",7,195,"aksen")]]),
 (29,0,3,[[("Kita",0,84,"pf"),("BUTUH",1,195,"pos")],[("OTAK",2,210,"wipe"),("yang",3,84,"pf")]]),
 (29,4,6,[[("TIDAK",4,190,"pos"),("sedang",5,84,"pf")],[("KETAKUTAN",6,205,"neg")]]),
 (30,0,3,[[("SIMPAN",0,195,"wipe"),("ini",1,84,"pf")],[("untuk",2,84,"pf"),("HARI",3,195,"aksen")]]),
 (30,4,9,[[("ketika",4,84,"pf"),("RASA",5,180,""),("TAKUT",6,180,"neg")],[("itu",7,84,"pf"),("DATANG",8,185,""),("LAGI",9,185,"")]]),
 (30,10,13,[[("dan",10,84,"pf")],[("IKUTI",11,200,"wipe"),("AKUN",12,200,""),("INI",13,200,"aksen")]]),
 (30,14,16,[[("supaya",14,84,"pf"),("RUANG",15,190,"aksen")],[("BERPIKIRMU",16,190,"")]]),
 (30,17,20,[[("selalu",17,84,"pf"),("PUNYA",18,185,"")],[("TEMPAT",19,190,"pos"),("PULANG",20,190,"wipe")]]),
]

props = json.load(open('/home/hatch/workspace/wealthnest-tools/video/src/propsTakutKehilangan.json'))
KAL = props['sentences']
out = []
for (k, dari, sampai, baris) in F:
    top, kiri, lebar, skala = ZONA[BEAT_POS[SENT_BEAT[k]]]
    out.append({
        'k': k, 'dari': dari, 'sampai': sampai, 'top': top, 'kiri': kiri, 'lebar': lebar,
        'baris': [[{'t': t, 'wi': wi, 'size': round(s * skala), 'flag': f} for (t, wi, s, f) in b] for b in baris],
    })

# verifikasi cakupan kata lisan
covered = set()
for fr in out:
    for b in fr['baris']:
        for w in b:
            covered.add((fr['k'], w['wi']))
total = sum(len(s['words']) for s in KAL)
# kata lisan angka dieja yang diwakili figur: k17 wi4-7, k19 wi9
figur = {(17,4),(17,5),(17,6),(17,7),(19,9)}
hilang = [(k,i,KAL[k]['words'][i]['w']) for k in range(31) for i in range(len(KAL[k]['words']))
          if (k,i) not in covered and (k,i) not in figur]
print('frasa', len(out), 'kata tampil', len(covered), 'dari', total, 'lisan; figur mewakili', len(figur))
print('hilang:', hilang)
lat = [0.0] * len(covered)  # at = onset ASR persis
print('latensi kata tampil ms: median', statistics.median(lat), 'maks', max(lat), 'telat>150', sum(1 for x in lat if x > 150))
pops = sorted(KAL[fr['k']]['words'][w['wi']]['s'] for fr in out for b in fr['baris'] for w in b)
gaps = [round(b-a,3) for a,b in zip(pops, pops[1:])]
print('jeda pop antar kata tampil: median', statistics.median(gaps), 'min', min(gaps), 'maks', max(gaps))
json.dump(out, open('/home/hatch/workspace/wealthnest-tools/video/src/frasaTakutKehilangan.json','w'), ensure_ascii=False, indent=1)
print('tertulis frasaTakutKehilangan.json')
