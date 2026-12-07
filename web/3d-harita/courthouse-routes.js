// Public building addresses from the linked court pages/reports (checked 2026-12-07).
// A station is only set where there is a useful access point in the bundled network.
const caglayan = 'https://istanbul.adalet.gov.tr/iletisim';
const bakirkoy = 'https://bakirkoy.adalet.gov.tr/ulasim';
const anadolu = 'https://istanbulanadolu.adalet.gov.tr/';
const buyukcekmece = 'https://rayp.adalet.gov.tr/resimler/17/dosya/evrak2026-04-03-10-01-0603-04-202610-02-am.pdf#page=8';

export const courthouses = [
 ['caglayan','İstanbul Adalet Sarayı (Çağlayan)','Şişli Merkez Mah. Abide-i Hürriyet Cd. No:223 Şişli, İstanbul',caglayan,'Çağlayan'],
 ['kustepe','İstanbul Adliyesi Kuştepe Ek Binası (İcra)','Kuştepe Mah. İnönü Cd. No:1 Şişli, İstanbul',caglayan],
 ['bakirkoy','Bakırköy Adliyesi Ana Bina (İncirli)','Osmaniye Mah. İsmail Erez Blv. No:14 Bakırköy, İstanbul',bakirkoy,'İncirli'],
 ['bahcelievler','Bakırköy Adliyesi Bahçelievler Ek Binası (Yenibosna)','Fevzi Çakmak Mah. Ahmet Taner Kışlalı Cd. No:6 Bahçelievler, İstanbul',bakirkoy,'Yenibosna'],
 ['anadolu','İstanbul Anadolu Adalet Sarayı (Kartal)','Esentepe Mah. E-5 Güney Yan Yol Cd. No:39 Kartal, İstanbul',anadolu+'anadolu-adalet-sarayi-iletisim-bilgileri','Hastane Adliye'],
 ['bam','İstanbul Bölge Adliye Mahkemesi (Kartal)','Orhantepe Mah. Üsküdar Cd. No:236/A Kartal, İstanbul','https://istanbulbam.adalet.gov.tr/iletisim','Cevizli'],
 ['bim','İstanbul Bölge İdare Mahkemesi (Bağcılar)','Mahmutbey Mah. 2459. Sk. No:6 Bağcılar, İstanbul','https://istanbulbim.adalet.gov.tr/iletisim'],
 ['kucukcekmece','Küçükçekmece Adalet Sarayı','Kartaltepe Mah. Malazgirt Cd. No:2-4 Küçükçekmece, İstanbul','https://kucukcekmece.adalet.gov.tr/iletisim','Sefaköy'],
 ['buyukcekmece','Büyükçekmece Adliyesi Ana Bina','Fatih Mah. Kordonboyu Cd. No:4 Büyükçekmece, İstanbul',buyukcekmece],
 ['mimarsinan','Büyükçekmece Adliyesi Mimarsinan Ek Binası','Mimarsinan Merkez Mah. 196. Sk. No:3 Büyükçekmece, İstanbul',buyukcekmece],
 ['hilal','Büyükçekmece Adliyesi 2. Ek Bina','19 Mayıs Mah. Hilal Cd. No:38 Büyükçekmece, İstanbul',buyukcekmece],
 ['gop','Gaziosmanpaşa Adalet Sarayı (5. Levent)','5. Levent Mah. Mareşal Fevzi Çakmak Cd. B Blok No:29/1 Eyüpsultan, İstanbul','https://gaziosmanpasa.adalet.gov.tr/iletisim'],
 ['silivri','Silivri Adalet Sarayı','Alibey Mah. Turgut Özal Blv. No:32-34 Silivri, İstanbul','https://silivri.adalet.gov.tr/iletisim'],
 ['catalca','Çatalca Adliyesi','Ferhat Paşa Mah. Ulus Cd. No:26 Çatalca, İstanbul','https://silivri.adalet.gov.tr/catalca-adliyesi'],
 ['adalar','Adalar Adliyesi (Büyükada)','Nizam Mah. Çankaya Cd. No:21 Büyükada, İstanbul',anadolu+'amp/anadolu-adalet-sarayi-mulhakat-adliyeleri'],
 ['beykoz','Beykoz Adliyesi','Gümüşsuyu Mah. Şehit Bülent Kocabıyık Cd. Beykoz, İstanbul',anadolu+'istanbul-beykoz-adliyesi'],
 ['sile','Şile Adliyesi','Şile Hükümet Konağı, Şile Merkez, İstanbul',anadolu+'istanbul-sile-adliyesi'],
].map(([id,name,address,source,station])=>({id,name,address,source,station}));

export function directionsUrl(origin,destination,travelmode='transit'){
 const url=new URL('https://www.google.com/maps/dir/');
 url.search=new URLSearchParams({api:'1',origin,destination,travelmode});
 return url.href;
}

export function courthouseTrip(fromId,toId){
 const from=courthouses.find(c=>c.id===fromId),to=courthouses.find(c=>c.id===toId);
 if(!from||!to||from===to)return null;
 return {from,to,external:directionsUrl(from.address,to.address)};
}

export function stationAddress(station){
 return station==='Çağlayan'||station==='Sefaköy'||station==='İncirli'?'Metrobüs '+station+', İstanbul':
        station==='Cevizli'?'Cevizli Marmaray İstasyonu, Kartal, İstanbul':
        station==='Hastane Adliye'?'Hastane-Adliye Metro İstasyonu, Kartal, İstanbul':
        'Yenibosna Metro ve Metrobüs, İstanbul';
}
