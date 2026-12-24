// Content of the case pages. Every text is [Finnish, English].
// stage: what the sand builds. pic = photograph (cover with a focus x, or fit 'whole' beside the text), word = a word written in sand.
// blocks: text {h, p:[...]}, full {img, r}, side {img, r, h, p}, quote.
window.WORKS={
order:['temple','fair-factory','3d','arvo','k-ruoka','hyva','practical-ai'],
temple:{name:['Lukhang-temppeli','Lukhang Temple'],line:['3D-tulostettu malli MACO-museon näyttelyssä.','The 3D printed model on show at the MACO museum.'],
 stage:[
  {pic:'temple-hero',x:.5,sandy:-.42,h:['Meditaatiota mallintamalla.','Meditation through modelling.'],p:['3D-malli viidennen Dalai-laman salaisesta temppelistä Lhasassa.','A 3D model of the fifth Dalai Lama’s secret temple in Lhasa.']},
  {pic:'temple-close',x:.6,air:1.12,sandy:-.5,h:['Mallinnettu silmällä.','Modelled by eye.'],p:['Rakennepiirustuksia tai pohjapiirroksia ei ollut. Malli rakentui historiallisista teksteistä, valokuvista ja yhdestä yksityiskohtia näyttävästä kuvasta.','There were no structural drawings or floor plans. The model was built from historical texts, photographs and one image of the fine details.']},
  {pic:'temple-top',fit:'whole',sandy:-1.6,h:['Tuhansia osia.','Thousands of parts.'],p:['Jokainen räystäs, pilari ja kaide mallinnettiin silmämääräisesti Blenderissä.','Every roof edge, pillar and railing was modelled by eye in Blender.']}],
 facts:[['3D-mallinnus, Blender','3D modelling, Blender'],['Renderöinti, Octane','Rendering, Octane'],['3D-tulostuksen valmistelu','3D print preparation'],['Näyttely','Exhibition']],
 intro:['Lukhang seisoo järven saarella Potala-palatsin takana Lhasassa. Minna-Maaria kutsuttiin mallintamaan se MACO-museon näyttelyyn Italian Arcidossoon.','Lukhang stands on an island in a lake behind the Potala in Lhasa. Minna-Maaria was invited to model it for an exhibition at MACO, the Museum of Oriental Art and Culture in Arcidosso, Italy.'],
 blocks:[
  {img:'temple-exhib',r:'2/1',alt:['3D-tulostettu temppeli pyöreällä alustalla museossa','The 3D printed temple on a round base in the museum']},
  {h:['Oma harjoituksensa','A practice of its own'],p:[['Hitaasta ja toistuvasta työstä tuli oma harjoituksensa: tunteja keskittymistä mittasuhteisiin ja yksityiskohtiin osa kerrallaan, samassa hengessä, jossa temppeli aikanaan rakennettiin.','The slow, repetitive work became a practice of its own: hours of attention to proportion and detail, part by part, in the same spirit in which the temple was once built.']]},
  {quote:['Kolmiulotteiselle mallintajalle ei ole suurempaa kunniaa kuin tulla kutsutuksi mallintamaan temppeli, jonka täytyy tulla nähdyksi ja digitalisoiduksi nykyaikaa varten.','There is no greater honour for a 3D modeller than to be invited to model a temple that needs to be seen and digitalised for the modern age.']},
  {img:'temple-exhib2',r:'4/3',alt:['Temppelin malli näyttelyssä maalauksen edessä','The temple model in the exhibition, in front of a painting'],h:['Pikseleistä tulosteeksi','From pixels to print'],p:[['Malli muunnettiin tulostusta varten Autodesk Fusionin muotoon. Tulostuksen teki Italiassa Cruzio Aloisi.','The model was converted into an Autodesk Fusion file and printed in Italy by Cruzio Aloisi.'],['Kiitos Dorzho Dugaroville ja museonjohtaja Alex Siedleckille kutsusta sekä kuraattori Jakob Winklerille näyttelystä.','Thanks to Dorzho Dugarov and museum director Alex Siedlecki for the invitation, and to curator Jakob Winkler for the exhibition.']]}]},
'fair-factory':{name:['Fair Factory','Fair Factory'],line:['Messuosastoja ja markkinointia.','Exhibition stands and marketing.'],
 stage:[
  {pic:'expo',fit:'whole',sandy:-1,h:['Osastoja, joille pysähdytään.','Stands that make people stop.'],p:['Messumuotoilua ja markkinointia Fair Factorylle.','Exhibition design and marketing for Fair Factory.']}],
 facts:[['Messumuotoilu','Exhibition design'],['Markkinointistrategia','Marketing strategy'],['Verkkosivut','Websites'],['Myyntimateriaalit','Sales materials'],['Analytiikka','Analytics']],
 intro:['Fair Factory suunnittelee ja rakentaa messuja, tapahtumia ja mittatilauskalusteita. Minna-Maaria on yrityksen ainoa markkinoija ja yksi sen muotoilijoista.','Fair Factory designs and builds exhibitions, events and custom furniture. Minna-Maaria is its only marketer and one of its designers.'],
 blocks:[
  {h:['Kenen pitää pysähtyä?','Who should stop?'],p:[['Jokainen osasto lähtee asiakkaan tavoitteesta: kenen pitää pysähtyä, mitä hänen pitää muistaa ja mitä tehdä seuraavaksi.','Every stand starts from the client’s goal: who should stop, what they should remember and what they should do next.']]},
  {h:['Tilat','Spaces'],p:[['Kymmeniä messualueita ensimmäisestä konseptikuvasta tuotantokuviin Vantaan verstaalle.','Dozens of trade fair areas, from the first concept render to production drawings for the workshop in Vantaa.']]},
  {h:['Markkinointi','Marketing'],p:[['Uudet verkkosivut, kokonaan uusi myyntiesitys, Google Analytics käyttöön ja omistajien kanssa läpikäyty markkinoinnin vuosikello.','New websites, a completely new pitch deck, Google Analytics in place and a marketing annual plan reviewed with the owners.'],['Omistajien kanssa hän valitsi markkinointikumppanin, joka tuo nyt liidejä.','Together with the owners she chose a marketing partner that now brings in leads.']]}]},
'3d':{name:['3D ja liike','3D and motion'],line:['Mallinnuksia ja visualisointeja.','Models and visualisations.'],
 stage:[{pic:'anim',x:.55,sandy:-.7,h:['Muotoa ja liikettä.','Form and motion.'],p:['Omia mallinnuksia ja animaatioita.','Models and animations of my own.']}],
 facts:[['3D-muotoilu','3D design'],['Animaatio','Animation'],['3D-visualisointi','3D visualisation'],['Blender','Blender']],
 intro:['Esineitä, tiloja ja hahmoja, myös parametrisesti mallinnettuna.','Objects, spaces and characters, modelled parametrically too.'],
 blocks:[
  {img:'kaiku',r:'5/4',alt:['Kaksi puista KAIKU-kaiutinta','Two wooden KAIKU speakers'],h:['KAIKU','KAIKU'],p:[['Puinen kaiutin.','A wooden speaker.']]},
  {img:'stool',r:'5/4',alt:['Taivutetusta puusta tehty jakkara','A stool made of bent wood'],h:['Taivutettu jakkara','Bent stool'],p:[['Yksi taivutettu linja, yksi jakkara.','One bent line, one stool.']]},
  {img:'power',r:'8/5',alt:['Leikkauskuva voimalaitoksesta maisemassa','A cutaway of a power plant in a landscape'],h:['Voimalaitos','Power plant'],p:[['Energiainfrastruktuuri helposti ymmärrettävänä.','Energy infrastructure made easy to understand.']]}]},
arvo:{name:['AR.VO','AR.VO'],line:['Käyttöliittymät AR- ja VR-ympäristöihin.','Interfaces for AR and VR.'],
 stage:[
  {word:'AR / VR',h:['Käyttöliittymä suoraan silmien edessä.','An interface right before your eyes.'],p:['Muotoilun vetäjä AR/VR-alustoille ja AR-laseille.','Design lead for AR/VR platforms and AR glasses.']}],
 facts:[['Design Lead','Design Lead'],['UI ja UX','UI and UX'],['Designjärjestelmä','Design system'],['Figma ja Blender','Figma and Blender'],['Joulukuu 2023 – toukokuu 2025','December 2023 – May 2025']],
 intro:['Minna-Maaria johti AR.VO:n tuotteiden kokonaisilmettä ja käyttöliittymää noin kymmenen hengen tiimissä.','Minna-Maaria led the overall look and interface of AR.VO’s products in a team of about ten.'],
 blocks:[
  {h:['Haaste','The challenge'],p:[['AR-lasien ja immersiivisten alustojen käyttöliittymille on vain vähän vakiintuneita malleja, joihin nojata.','Interfaces for AR glasses and immersive platforms have few established patterns to lean on.']]},
  {h:['Työ','The work'],p:[['Työ ulottui designjärjestelmästä yksittäisiin näkymiin Figmassa ja Blenderissä, ja tekoäly oli osa prosessia.','The work ran from the design system to individual screens, in Figma and Blender, with AI as part of the workflow.']]}]},
'k-ruoka':{name:['Kesko','Kesko'],line:['Sovellus, uutiskirje ja retail media.','App, newsletter and retail media.'],
 stage:[
  {word:'K-Ruoka',h:['Ruokakauppa taskussa.','A grocery store in your pocket.'],p:['K-Ruoka-sovelluksen markkinointi, K-Citymarketin uutiskirje ja retail media.','Marketing the K-Ruoka app, the K-Citymarket newsletter and retail media.']}],
 facts:[['Sovellusmarkkinointi','App marketing'],['Verkkokauppa','E-commerce'],['Contentful','Contentful'],['Adobe Campaign','Adobe Campaign'],['Koulutus','Training']],
 intro:['Minna-Maaria vastasi K-Ruoka-sovelluksesta ketjumarkkinoinnissa ja osallistui verkkosivujen ja verkkokaupan kehittämiseen.','Minna-Maaria was responsible for the K-Ruoka app in chain marketing and took part in developing the website and e-commerce.'],
 blocks:[
  {h:['Sovellus','The app'],p:[['Työtä ketjumarkkinoinnin, kehitystiimien ja kauppojen välissä, jotta sovellus kertoi oikean asian oikealle asiakkaalle. Kollegat kutsuivat häntä nimellä ”madame K-Ruoka-sovellus”.','Work between chain marketing, development teams and the stores, so that the app said the right thing to the right customer. Colleagues called her “Madame K-Ruoka app”.'],['Sovellus- ja verkkosisältöjen suunnittelu ja tuotanto Contentfulissa, kehityksen painopisteiden ohjaus markkinoinnin näkökulmasta ja kollegoiden kouluttaminen.','Planning and producing app and web content in Contentful, steering development priorities from the marketing side and training colleagues.']]},
  {h:['Uutiskirje','The newsletter'],p:[['Kolmen vuoden ajan hän teki K-Citymarketin uutiskirjettä yksin. Se lähti erittäin suurelle asiakaskunnalle räätälöidyn Adobe Campaignin kautta.','For three years she was the only person making the K-Citymarket newsletter, sent to a very large customer base through a customised Adobe Campaign.'],['Intiassa toimiva tiimi rakensi asiakassegmentit ja tarjousten logiikan. Hän vastasi sisällöistä, lähetyksistä, tulosseurannasta ja koordinoinnista.','A team in India built the customer segments and offer logic. She owned the content, the sends, the results tracking and the coordination.']]},
  {h:['Retail media','Retail media'],p:[['Kun Kesko alkoi myydä K-Ruoan mediatilaa suurille elintarvikeyrityksille, hän tuotti sisällöt näihin mediapaketteihin.','When Kesko began selling media space on K-Ruoka to major food companies, she produced the content for those media packages.']]}]},
hyva:{name:['HYVÄ','HYVÄ'],line:['Kirjahylly massiivitammesta.','A bookshelf in solid oak.'],
 stage:[
  {pic:'hyva',x:.35,sandy:-.35,h:['Tehty käsin. Tehty kestämään.','Made by hand. Made to last.'],p:['Kirjahylly massiivitammesta.','A bookshelf in solid oak.']}],
 facts:[['Huonekalumuotoilu','Furniture design'],['Puutyö','Woodwork'],['SolidWorks','SolidWorks']],
 intro:['Suunniteltu ja tehty itse ensimmäisestä luonnoksesta viimeiseen liitokseen. Rehellinen materiaali, näkyvä rakenne ja trendejä pidempi käyttöikä.','Designed and built by one person, from the first sketch to the last joint. Honest material, visible structure, built to outlast trends.'],blocks:[]},
'practical-ai':{name:['Practical AI','Practical AI'],line:['Tekoälykuvatuotantoa jo ennen kuin se oli arkea.','AI image production, long before it was everyday.'],
 stage:[
  {pic:'mjp',fit:'whole',x:.32,sandy:-.7,h:['Ennen kuin se oli arkea.','Before it was everyday.'],p:['Kampanjakuvia Midjourneylla.','Campaign images made with Midjourney.']},
  {pic:'mjd',x:.62,sandy:-.6,h:['Varhaisia kokeiluja.','Early experiments.'],p:['Midjourney on ollut työkaluna sen julkaisusta asti.','Midjourney has been a tool since its launch.']}],
 facts:[['Tekoälykuvatuotanto','AI image production'],['Kampanjavisuaalit','Campaign visuals'],['Koulutus','Training']],
 intro:['Kampanjakuvien lisäksi Minna-Maaria koulutti toimiston henkilöstöä käyttämään tekoälyä hyvin.','Alongside the campaign images, Minna-Maaria trained agency staff to use AI well.'],blocks:[]},
about:{name:['Minna-Maaria Åberg','Minna-Maaria Åberg'],
 stage:[{pic:'portrait',x:.25,face:1,sandy:-.9,h:['Suunnittelen, rakennan ja markkinoin.','I design, build and market.'],p:['Helsinkiläinen markkinoija ja muotoilija.','A designer and marketer from Helsinki.']}],
 facts:[['Strategia','Strategy'],['Sisältö','Content'],['Muotoilu','Design'],['Toteutus','Making']],
 intro:['Strategia, sisältö ja muotoilu yhdeltä ihmiseltä, joka myös toteuttaa ne.','Strategy, content and design from one person who can also build it.'],
 blocks:[
  {h:['Kuka','Who'],p:[['Yli kymmenen vuotta vähittäiskaupan ja digitaalisen markkinoinnin parissa Keskolla. Art Director Hill & Knowlton Finlandilla, asiakkaina muun muassa ABB, Microsoft ja Konecranes. AR/VR-alustojen ja AR-lasien muotoilun vetäjä AR.VO:lla.','Over a decade in retail and digital marketing at Kesko. Art Director at Hill & Knowlton Finland for clients such as ABB, Microsoft and Konecranes. Design lead for AR/VR platforms and AR glasses at AR.VO.'],['Nyt Fair Factoryn markkinointipäällikkö ja muotoilija. Samalla valmistuvat maisteriopinnot, Design for the Planet, LAB-ammattikorkeakoulussa.','Now Marketing Manager and Designer at Fair Factory, while completing an MA in Design for the Planet at LAB University of Applied Sciences.']]},
  {quote:['Digiajan analoginen hirviö. Tekoälyä joka päivä, mutta idea, harkinta ja viimeistely pysyvät ihmisen käsissä.','A digital age analog monster. AI every day, but the idea, the judgement and the finish stay human.'],plain:1},
  {h:['Markkinointi','Marketing'],p:[['Strategia ja vuosisuunnittelu, retail media, uutiskirjeet ja CRM, sovellus- ja verkkokauppamarkkinointi, analytiikka ja toimistokumppanit.','Strategy and annual planning, retail media, newsletters and CRM, app and e-commerce marketing, analytics and agency partners.']]},
  {h:['Muotoilu','Design'],p:[['UI ja UX AR/VR-ympäristöihin, messu- ja tilasuunnittelu, 3D-mallinnus ja visualisointi, huonekalut, graafinen suunnittelu ja myyntiesitykset.','UI and UX for AR/VR, exhibition and spatial design, 3D modelling and rendering, furniture, graphic design and pitch decks.']]},
  {h:['Tekoäly','AI'],p:[['Midjourney sen julkaisusta asti, toimiston henkilöstön kouluttaminen sekä UKK-sivun, verkkosivuston lisäosan ja ohjelmistotyökalun koodaaminen tekoälyn avulla.','Midjourney since its launch, training agency staff, and coding a FAQ page, a website plugin and a software tool with AI.']]},
  {h:['Työkalut','Tools'],p:[['Adobe Campaign, Contentful, Liana, Google Analytics, Figma, Adobe CC, Canva, Blender, SolidWorks, 3ds Max, AutoCAD, Rhino, Midjourney, Claude, ChatGPT ja Copilot.','Adobe Campaign, Contentful, Liana, Google Analytics, Figma, Adobe CC, Canva, Blender, SolidWorks, 3ds Max, AutoCAD, Rhino, Midjourney, Claude, ChatGPT and Copilot.']]},
  {h:['Kokemus','Experience'],rows:[
   [['Nyt','Now'],'Fair Factory',['Markkinointipäällikkö ja muotoilija','Marketing Manager and Designer']],
   ['2023–2025','AR.VO','Design Lead'],['','Hill & Knowlton Finland','Art Director'],['2010–','Kesko','Senior Digital Content Specialist'],
   ['2016–2017','Peili',['Tuote- ja sisustussuunnittelija','Product and Interior Designer']],
   [['Käynnissä','Ongoing'],'LAB',['Maisteriopinnot, Design for the Planet','MA, Design for the Planet']],
   ['2018','Beaux-arts Angers',['Erasmus-vaihto, muotoilu','Erasmus exchange in design']],
   ['2014',['Helsingin yliopisto','University of Helsinki'],['Elintarviketieteiden maisteri, markkinointi','Master of Food Sciences, marketing']]]}]}
};
