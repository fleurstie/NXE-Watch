(() => {
 const $ = id => document.getElementById(id);
 const catalog = {
  cpu: {
   'Intel Core — 2008–2017': ['Core 2 Duo E8400','Core 2 Quad Q6600','Core 2 Quad Q9550','Core i3-530','Core i5-750','Core i7-920','Core i7-980X','Core i3-2100','Core i5-2400','Core i5-2500K','Core i7-2600K','Core i3-3220','Core i5-3470','Core i5-3570K','Core i7-3770K','Core i3-4130','Core i5-4570','Core i5-4690K','Core i7-4770K','Core i7-4790K','Core i7-5775C','Core i3-6100','Core i5-6400','Core i5-6500','Core i5-6600K','Core i7-6700K','Core i3-7100','Core i5-7400','Core i5-7600K','Core i7-7700K'],
   'Intel Core — 2017–2024': ['Core i3-8100','Core i5-8400','Core i5-8600K','Core i7-8700K','Core i3-9100F','Core i5-9400F','Core i5-9600K','Core i7-9700K','Core i9-9900K','Core i3-10100F','Core i5-10400F','Core i5-10600K','Core i7-10700K','Core i9-10900K','Core i5-11400F','Core i5-11600K','Core i7-11700K','Core i9-11900K','Core i3-12100F','Core i5-12400F','Core i5-12600K','Core i7-12700K','Core i9-12900K','Core i3-13100F','Core i5-13400F','Core i5-13600K','Core i7-13700K','Core i9-13900K','Core i3-14100F','Core i5-14400F','Core i5-14600K','Core i7-14700K','Core i9-14900K'],
   'Intel Core Ultra': ['Core Ultra 5 225','Core Ultra 5 235','Core Ultra 5 245K','Core Ultra 7 265K','Core Ultra 9 285K'],
   'Intel Xeon': ['Xeon E5450','Xeon X5460','Xeon W3520','Xeon X5550','Xeon X5650','Xeon X5660','Xeon X5670','Xeon X5675','Xeon X5680','Xeon X5690','Xeon E3-1230 v2','Xeon E3-1231 v3','Xeon E5-1650','Xeon E5-1650 v2','Xeon E5-1650 v3','Xeon E5-1650 v4','Xeon E5-2670','Xeon E5-2680 v2','Xeon E5-2680 v3','Xeon E5-2690 v4','Xeon W-2145','Xeon W-2295','Xeon W-2495X'],
   'AMD older desktop': ['Athlon II X2 250','Athlon II X4 640','Phenom II X4 955','Phenom II X6 1090T','FX-4100','FX-6300','FX-8320','FX-8350','FX-9590','A8-7600','A10-7850K','Athlon 3000G'],
   'AMD Ryzen AM4': ['Ryzen 3 1200','Ryzen 3 1300X','Ryzen 3 2200G','Ryzen 3 2300X','Ryzen 3 3100','Ryzen 3 3200G','Ryzen 3 3300X','Ryzen 5 1400','Ryzen 5 1500X','Ryzen 5 1600','Ryzen 5 1600X','Ryzen 5 2400G','Ryzen 5 2600','Ryzen 5 2600X','Ryzen 5 3400G','Ryzen 5 3500X','Ryzen 5 3600','Ryzen 5 3600X','Ryzen 5 4500','Ryzen 5 4600G','Ryzen 5 5500','Ryzen 5 5600','Ryzen 5 5600G','Ryzen 5 5600X','Ryzen 7 1700','Ryzen 7 1700X','Ryzen 7 1800X','Ryzen 7 2700','Ryzen 7 2700X','Ryzen 7 3700X','Ryzen 7 3800X','Ryzen 7 5700','Ryzen 7 5700G','Ryzen 7 5700X','Ryzen 7 5700X3D','Ryzen 7 5800X','Ryzen 7 5800X3D','Ryzen 9 3900X','Ryzen 9 3950X','Ryzen 9 5900X','Ryzen 9 5950X'],
   'AMD Ryzen AM5': ['Ryzen 5 7500F','Ryzen 5 7600','Ryzen 5 7600X','Ryzen 5 7600X3D','Ryzen 5 8500G','Ryzen 5 8600G','Ryzen 5 9600X','Ryzen 7 7700','Ryzen 7 7700X','Ryzen 7 7800X3D','Ryzen 7 8700G','Ryzen 7 9700X','Ryzen 7 9800X3D','Ryzen 9 7900','Ryzen 9 7900X','Ryzen 9 7900X3D','Ryzen 9 7950X','Ryzen 9 7950X3D','Ryzen 9 9900X','Ryzen 9 9950X','Ryzen 9 9900X3D','Ryzen 9 9950X3D'],
   'Laptop and handheld': ['Core i5-8250U','Core i7-8650U','Core i5-1135G7','Core i7-1165G7','Core i5-1240P','Core i7-12700H','Core i7-13700H','Core Ultra 7 155H','Ryzen 5 4500U','Ryzen 7 4800H','Ryzen 5 5600U','Ryzen 7 5800H','Ryzen 7 6800U','Ryzen 7 7840U','Ryzen 7 8840U','Ryzen Z1','Ryzen Z1 Extreme','Steam Deck Zen 2 APU','Ryzen AI 9 HX 370'],
   'Other': ['Other Intel CPU','Other AMD CPU','Other x86-64 CPU']
  },
  gpu: {
   'NVIDIA GeForce GTX': ['GTX 460','GTX 560 Ti','GTX 570','GTX 580','GTX 650','GTX 660','GTX 670','GTX 680','GTX 750','GTX 750 Ti','GTX 760','GTX 770','GTX 780','GTX 780 Ti','GTX 950','GTX 960','GTX 970','GTX 980','GTX 980 Ti','GTX 1050','GTX 1050 Ti','GTX 1060 3GB','GTX 1060 6GB','GTX 1070','GTX 1070 Ti','GTX 1080','GTX 1080 Ti','GTX 1630','GTX 1650','GTX 1650 Super','GTX 1660','GTX 1660 Super','GTX 1660 Ti'],
   'NVIDIA GeForce RTX': ['RTX 2060','RTX 2060 Super','RTX 2070','RTX 2070 Super','RTX 2080','RTX 2080 Super','RTX 2080 Ti','RTX 3050','RTX 3060','RTX 3060 Ti','RTX 3070','RTX 3070 Ti','RTX 3080','RTX 3080 Ti','RTX 3090','RTX 3090 Ti','RTX 4060','RTX 4060 Ti','RTX 4070','RTX 4070 Super','RTX 4070 Ti','RTX 4070 Ti Super','RTX 4080','RTX 4080 Super','RTX 4090','RTX 5050','RTX 5060','RTX 5060 Ti','RTX 5070','RTX 5070 Ti','RTX 5080','RTX 5090'],
   'AMD Radeon GCN and Vega': ['HD 7750','HD 7770','HD 7850','HD 7870','HD 7950','HD 7970','R7 250','R7 260X','R9 270','R9 280X','R9 290','R9 290X','R9 380','R9 390','R9 Fury X','RX 460','RX 470','RX 480','RX 550','RX 560','RX 570','RX 580 4GB','RX 580 8GB','RX 590','RX Vega 56','RX Vega 64','Radeon VII'],
   'AMD Radeon RDNA': ['RX 5500 XT','RX 5600 XT','RX 5700','RX 5700 XT','RX 6400','RX 6500 XT','RX 6600','RX 6600 XT','RX 6650 XT','RX 6700 XT','RX 6750 XT','RX 6800','RX 6800 XT','RX 6900 XT','RX 6950 XT','RX 7600','RX 7600 XT','RX 7700 XT','RX 7800 XT','RX 7900 GRE','RX 7900 XT','RX 7900 XTX','RX 9060 XT','RX 9070','RX 9070 XT'],
   'Intel graphics': ['HD Graphics 4000','HD Graphics 4600','UHD 620','UHD 630','UHD 730','UHD 770','Iris Xe','Arc A310','Arc A380','Arc A580','Arc A750','Arc A770','Arc B570','Arc B580'],
   'AMD integrated / handheld': ['Vega 3','Vega 8','Vega 11','Radeon 610M','Radeon 660M','Radeon 680M','Radeon 740M','Radeon 760M','Radeon 780M','Radeon 880M','Radeon 890M','Steam Deck RDNA 2'],
   'Other': ['Other NVIDIA GPU','Other AMD GPU','Other Intel GPU','Other integrated GPU']
  }
 };
 for (const [id,groups] of Object.entries(catalog)) {
  const select=$(id);
  for(const [name,models] of Object.entries(groups)){
   const group=document.createElement('optgroup');group.label=name;
   for(const model of models) group.append(new Option(model,model));
   select.append(group);
  }
 }
 $('cpu').value='Xeon X5675';$('gpu').value='RX 580 8GB';
 for(const gb of [2,4,6,8,12,16,24,32,48,64,96,128,192,256]) $('ram').append(new Option(gb+' GB',gb));
 $('ram').value='32';
 $('hw-form').addEventListener('submit',event=>{
  event.preventDefault();
  const fps=1+Math.floor(Math.random()*30);
  $('fps').textContent=fps;
  $('fps-fill').style.width=(fps/30*100)+'%';
  $('fps-config').textContent=[$('cpu').value,$('gpu').value,$('ram').value+' GB RAM',$('era').value,$('resolution').value,$('backend').value].join(' · ');
 });
})();
