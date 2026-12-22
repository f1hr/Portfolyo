// Metinler burada. Değiştirince: node build.mjs
import { writeFileSync } from 'node:fs';
const MAIL = 'infof1hr14@gmail.com', DISCORD = 'melihadam14', SITE = 'https://site-f1hrs-projects.vercel.app/';

const T = {
en: { dir: '', title: 'Melih, video editor for short and long videos',
  desc: 'Video editing for Reels, Shorts, TikTok and YouTube. Hooks, animation and sound built from what the speaker actually says.',
  nav: ['Work', 'Services', 'Contact'],
  h1: 'You explain it.<br>I make it visible.',
  lead: 'I edit short and long videos for businesses that know their trade. The graphics come from what the speaker really says.',
  cta: 'Send me your footage', watch: 'Watch the videos',
  heroSay: 'He says:', heroQ: '„Mechatronik ist komplett im Eimer.“', heroT: 'German idiom: the gearbox control unit is “completely in the bucket”, so it is ruined.', heroSee: 'So it goes in the bucket. Watch this moment',
  workH: 'Four videos from one car',
  workP: 'A German workshop filmed the gearbox repair on a Ford S-Max. I cut the footage into four shorts, each with its own question. The speech is German. Pick a line to jump to that moment.',
  sec: 's', play: 'Play from', 
  v2: ['More expensive than new?', 'Three findings, then the bill. The viewer sees why single parts cost more than a whole gearbox.'],
  b2: [['Hier ist der Zylinder auch gebrochen', 'The cylinder is broken too', 'The part is circled, the finding gets a red cross.'],
       ['Lamellen sind verbrannt', 'The clutch plates are burnt', 'The plates turn black one by one.'],
       ['Siehst du das? Ist gebrochen', 'See that? It’s broken', 'Close-up, with the crack marked.'],
       ['Dann bist du teurer als das neue Getriebe', 'Then you pay more than for the new gearbox', 'The parts stack up until they pass the new one.']],
  v1: ['Old oil cooler?', 'One clear opinion in 17 seconds.'],
  b1: [['Egal ob das Späne sind', 'Whether it’s metal chips or not'], ['Den Ölkühler nicht wechseln', 'Not replacing the oil cooler']],
  v3: ['Repaired, but it jerks?', 'Takes away a worry customers have after a repair.'],
  b3: [['Das Getriebe lernt sich an', 'The gearbox is still learning'], ['Eine kurze Probefahrt', 'A short test drive']],
  v4: ['Shifting late?', 'Five causes, each with its own drawing.'],
  b4: [['Direkten Einfluss auf das Getriebe', 'Directly affects the gearbox'], ['Einspritzdüsen, Turbolader …', 'Injectors, turbocharger …']],
  servH: 'What you can hire me for',
  s: [['Short videos', 'Reels, Shorts and TikTok. One video, or a fixed number every week or month. You get the hook, the cut, on-screen text, animation and sound.'],
      ['Video series in volume', 'One approved design, many versions: a video per branch, product or language. Names and texts change, the look stays the same. I check every file before it goes out.'],
      ['Long videos', 'YouTube videos, interviews and explainers, plus shorts cut from the same recording. The samples here are all short, so we begin with one section and you decide from there.']],
  howH: 'How a video gets made',
  how: [['You send the footage.', 'A phone recording is fine, as long as the speech is clear.'], ['I suggest two openings and a scene plan.', 'You choose before I start editing.'], ['I edit.', 'Your speaker’s words keep their meaning. I only cut stumbles and repeats.'], ['You review it, I deliver.', 'Finished MP4 files, in vertical or widescreen format.']],
  meH: 'Who you work with', me: 'I’m Melih. I’ve been editing videos for more than a year, currently for a German engine and gearbox workshop. You deal with me directly, and I work remotely.',
  cH: 'Got footage lying around?', cP: 'Tell me what the video is about, how long it should be and when you need it.', copy: 'Copy Discord name', copied: 'Copied', mailS: 'Video project' },
de: { dir: 'de/', title: 'Melih, Videoeditor für kurze und lange Videos',
  desc: 'Videoschnitt für Reels, Shorts, TikTok und YouTube. Hook, Animation und Ton entstehen aus dem, was wirklich gesagt wird.',
  nav: ['Arbeiten', 'Leistungen', 'Kontakt'],
  h1: 'Sie erklären es.<br>Ich mache es sichtbar.',
  lead: 'Ich schneide kurze und lange Videos für Betriebe, die ihr Fach verstehen. Die Grafiken entstehen aus dem, was wirklich gesagt wird.',
  cta: 'Rohmaterial schicken', watch: 'Videos ansehen',
  heroSay: 'Er sagt:', heroQ: '„Mechatronik ist komplett im Eimer.“', heroT: '', heroSee: 'Also landet sie im Eimer. Stelle ansehen',
  workH: 'Ein Auto, vier Videos',
  workP: 'Eine deutsche Werkstatt hat die Getriebereparatur an einem Ford S-Max gefilmt. Aus dem Material habe ich vier Kurzvideos geschnitten, jedes mit einer eigenen Frage. Ein Klick auf einen Satz springt zur passenden Stelle.',
  sec: 's', play: 'Abspielen ab',
  v2: ['Teurer als neu?', 'Drei Befunde, dann die Rechnung. Man sieht, warum einzelne Teile mehr kosten als ein ganzes Getriebe.'],
  b2: [['Hier ist der Zylinder auch gebrochen', '', 'Das Teil wird eingekreist, der Befund bekommt ein rotes Kreuz.'], ['Lamellen sind verbrannt', '', 'Die Lamellen werden nacheinander schwarz.'], ['Siehst du das? Ist gebrochen', '', 'Nahaufnahme, die Bruchstelle ist markiert.'], ['Dann bist du teurer als das neue Getriebe', '', 'Die Teile stapeln sich, bis sie das neue Getriebe überragen.']],
  v1: ['Ölkühler alt?', 'Eine klare Meinung in 17 Sekunden.'],
  b1: [['Egal ob das Späne sind', ''], ['Den Ölkühler nicht wechseln', '']],
  v3: ['Repariert. Ruckelt?', 'Nimmt Kunden eine Sorge, die nach der Reparatur oft aufkommt.'],
  b3: [['Das Getriebe lernt sich an', ''], ['Eine kurze Probefahrt', '']],
  v4: ['Schaltet spät?', 'Fünf Ursachen, jede mit eigener Zeichnung.'],
  b4: [['Direkten Einfluss auf das Getriebe', ''], ['Einspritzdüsen, Turbolader …', '']],
  servH: 'Das übernehme ich',
  s: [['Kurzvideos', 'Reels, Shorts und TikTok. Einzeln oder als feste Anzahl pro Woche oder Monat. Mit Hook, Schnitt, Texteinblendungen, Animation und Ton.'],
      ['Videoserien in großer Stückzahl', 'Ein freigegebenes Design, viele Versionen: ein Video pro Standort, Produkt oder Sprache. Namen und Texte wechseln, der Look bleibt. Ich prüfe jede Datei vor der Abgabe.'],
      ['Lange Videos', 'YouTube-Videos, Interviews und Erklärvideos, dazu Kurzvideos aus derselben Aufnahme. Die Beispiele hier sind alle kurz. Deshalb beginnen wir mit einem Abschnitt, und Sie entscheiden danach.']],
  howH: 'So entsteht ein Video',
  how: [['Sie schicken das Rohmaterial.', 'Eine Handyaufnahme reicht, wenn der Ton verständlich ist.'], ['Ich schlage zwei Einstiege und einen Szenenplan vor.', 'Sie wählen aus, bevor ich schneide.'], ['Ich schneide.', 'Die Aussage bleibt, wie sie ist. Nur Versprecher und Wiederholungen fallen weg.'], ['Sie prüfen, ich liefere.', 'Fertige MP4-Dateien, im Hoch- oder Querformat.']],
  meH: 'Mit wem Sie arbeiten', me: 'Ich bin Melih. Ich schneide seit über einem Jahr Videos, aktuell für eine deutsche Motoren- und Getriebewerkstatt. Sie sprechen direkt mit mir, ich arbeite remote.',
  cH: 'Liegt bei Ihnen noch Rohmaterial?', cP: 'Schreiben Sie mir kurz, worum es geht, wie lang das Video werden soll und bis wann Sie es brauchen.', copy: 'Discord-Namen kopieren', copied: 'Kopiert', mailS: 'Videoprojekt' },
tr: { dir: 'tr/', title: 'Melih, kısa ve uzun video editörü',
  desc: 'Reels, Shorts, TikTok ve YouTube için video kurgusu. Giriş, animasyon ve ses, konuşmacının gerçekten söylediği sözden çıkar.',
  nav: ['İşler', 'Hizmetler', 'İletişim'],
  h1: 'Siz anlatın.<br>Ben göstereyim.',
  lead: 'İşini iyi bilen işletmeler için kısa ve uzun videolar kurguluyorum. Ekrandaki grafikler, gerçekten söylenen sözlerden çıkıyor.',
  cta: 'Görüntünüzü gönderin', watch: 'Videoları izle',
  heroSay: 'Usta diyor ki:', heroQ: '„Mechatronik ist komplett im Eimer.“', heroT: 'Almanca deyim: şanzıman beyni “tamamen kovada”, yani çöp olmuş.', heroSee: 'Ben de kovaya attım. O anı izle',
  workH: 'Bir araba, dört video',
  workP: 'Almanya’daki bir atölye, Ford S-Max’in şanzıman tamirini çekti. O görüntülerden, her biri ayrı bir soruyu cevaplayan dört kısa video çıkardım. Konuşma Almanca. Bir cümleye tıklayınca video o ana gider.',
  sec: 'sn', play: 'Şuradan oynat:',
  v2: ['Yenisinden pahalı mı?', 'Önce üç arıza, sonra hesap. Tek tek parça almanın neden komple şanzımandan pahalı olduğu görülüyor.'],
  b2: [['Hier ist der Zylinder auch gebrochen', 'Burada silindir de kırılmış', 'Parça daire içine alınıyor, arızaya kırmızı çarpı konuyor.'], ['Lamellen sind verbrannt', 'Balatalar yanmış', 'Balatalar sırayla kararıyor.'], ['Siehst du das? Ist gebrochen', 'Görüyor musun? Kırılmış', 'Yakın çekimde kırık yer işaretli.'], ['Dann bist du teurer als das neue Getriebe', 'O zaman yeni şanzımandan pahalıya gelir', 'Parçalar üst üste dizilip yeni şanzımanı geçiyor.']],
  v1: ['Yağ soğutucusu eski mi?', '17 saniyede tek ve net bir görüş.'],
  b1: [['Egal ob das Späne sind', 'Talaş olsun olmasın'], ['Den Ölkühler nicht wechseln', 'Yağ soğutucusunu değiştirmemek']],
  v3: ['Tamir edildi, silkeliyor mu?', 'Müşterinin tamirden sonraki endişesini gideriyor.'],
  b3: [['Das Getriebe lernt sich an', 'Şanzıman kendini öğreniyor'], ['Eine kurze Probefahrt', 'Kısa bir deneme sürüşü']],
  v4: ['Geç mi vites atıyor?', 'Beş sebep, her birinin ayrı çizimi var.'],
  b4: [['Direkten Einfluss auf das Getriebe', 'Şanzımanı doğrudan etkiler'], ['Einspritzdüsen, Turbolader …', 'Enjektörler, turbo …']],
  servH: 'Hangi işleri alıyorum',
  s: [['Kısa videolar', 'Reels, Shorts ve TikTok. Tek video ya da haftalık, aylık sabit sayıda. Giriş, kurgu, ekran yazısı, animasyon ve ses dahil.'],
      ['Çok sayıda seri video', 'Tek onaylı tasarım, çok sayıda sürüm: her şube, ürün ya da dil için ayrı video. İsimler ve yazılar değişir, görünüm aynı kalır. Her dosyayı teslimden önce kontrol ederim.'],
      ['Uzun videolar', 'YouTube videoları, röportajlar ve anlatım videoları, aynı çekimden çıkan kısalarla birlikte. Buradaki örneklerin hepsi kısa. Bu yüzden tek bölümle başlarız, devamına siz karar verirsiniz.']],
  howH: 'Bir video nasıl çıkıyor',
  how: [['Görüntüyü gönderirsiniz.', 'Ses anlaşılıyorsa telefon çekimi yeter.'], ['İki giriş ve bir sahne planı öneririm.', 'Ben kurguya başlamadan siz seçersiniz.'], ['Kurgularım.', 'Sözün anlamı aynı kalır. Yalnız takılmaları ve tekrarları keserim.'], ['Siz bakarsınız, ben teslim ederim.', 'Dikey ya da yatay, hazır MP4 dosyaları.']],
  meH: 'Kiminle çalışacaksınız', me: 'Ben Melih. Bir yılı aşkın süredir video kurguluyorum, şu an Almanya’daki bir motor ve şanzıman atölyesi için. Doğrudan benimle konuşursunuz, uzaktan çalışırım.',
  cH: 'Elinizde bekleyen görüntü mü var?', cP: 'Videonun konusunu, ne kadar süreceğini ve ne zamana lazım olduğunu yazın.', copy: 'Discord adını kopyala', copied: 'Kopyalandı', mailS: 'Video projesi' },
};
const SECS = { 1: 17, 2: 31, 3: 36, 4: 37 };
const AT = { 1: [1.8, 11.2], 2: [2.6, 5.2, 13.2, 19.3], 3: [6.2, 13.6], 4: [2.8, 15.6] };
const mmss = s => '0:' + String(Math.floor(s)).padStart(2, '0');

function page(k) {
  const t = T[k], r = t.dir ? '../' : '', L = l => r + T[l].dir + 'index.html';
  const vid = n => `<video id="v${n}" controls playsinline preload="none" width="720" height="1280" poster="${r}media/p${n}.jpg" src="${r}media/smax-${n}.mp4" aria-label="${t['v' + n][0]}"></video>`;
  const say = b => `<q lang="de">${b[0]}</q>` + (b[1] ? `<span class="tr">${b[1]}</span>` : '');
  const small = n => `<article>${vid(n)}
<h3>${t['v' + n][0]} <span class="len">${SECS[n]} ${t.sec}</span></h3><p>${t['v' + n][1]}</p>
<ul class="lines">${t['b' + n].map((b, i) => `<li><button type="button" data-v="${n}" data-t="${AT[n][i]}" aria-label="${t.play} ${mmss(AT[n][i])}: ${b[0]}"><time>${mmss(AT[n][i])}</time><span>${say(b)}</span></button></li>`).join('')}</ul></article>`;
  return `<!DOCTYPE html>
<html lang="${k}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.title}</title>
<meta name="description" content="${t.desc}">
<meta property="og:title" content="${t.title}"><meta property="og:description" content="${t.desc}">
<meta property="og:image" content="${SITE}media/og.jpg"><meta property="og:type" content="website">
<meta name="theme-color" content="#ebeae4">
${Object.keys(T).map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${T[l].dir}">`).join('')}
<link rel="preload" href="${r}fonts/Archivo-ExtraBold.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="${r}style.css">
</head>
<body>
<nav class="wrap" aria-label="Menu"><a class="logo" href="#top">MELIH.EDITS</a>
<div class="links"><a href="#work">${t.nav[0]}</a><a href="#services">${t.nav[1]}</a><a href="#contact">${t.nav[2]}</a></div>
<div class="langs">${Object.keys(T).map(l => `<a href="${L(l)}" hreflang="${l}"${l === k ? ' aria-current="page"' : ''}>${l.toUpperCase()}</a>`).join('')}</div></nav>
<main id="top">
<header class="wrap hero"><div class="intro"><h1>${t.h1}</h1><p class="lead">${t.lead}</p>
<div class="acts"><a class="btn" href="mailto:${MAIL}?subject=${encodeURIComponent(t.mailS)}">${t.cta}</a><a class="txt" href="#work">${t.watch}</a></div></div>
<div class="demo"><div class="said"><p class="who">${t.heroSay}</p><p class="quote" lang="de">${t.heroQ}</p>${t.heroT ? `<p class="gloss">${t.heroT}</p>` : ''}
<button type="button" class="txt" data-v="2" data-t="9.3">${t.heroSee}</button></div>
<img src="${r}media/hero.jpg" width="900" height="1600" alt="" fetchpriority="high"></div></header>

<section id="work" class="wrap"><h2>${t.workH}</h2><p class="lead">${t.workP}</p>
<div class="lead-case"><div>${vid(2)}</div><div><h3>${t.v2[0]} <span class="len">${SECS[2]} ${t.sec}</span></h3><p>${t.v2[1]}</p>
<ol class="beats">${t.b2.map((b, i) => `<li><button type="button" data-v="2" data-t="${AT[2][i]}" aria-label="${t.play} ${mmss(AT[2][i])}: ${b[0]}"><img src="${r}media/b${i + 1}.jpg" width="400" height="711" alt="" loading="lazy"><span><time>${mmss(AT[2][i])}</time>${say(b)}<span class="did">${b[2]}</span></span></button></li>`).join('')}</ol></div></div>
<div class="three">${[4, 3, 1].map(small).join('\n')}</div></section>

<section id="services" class="wrap"><h2>${t.servH}</h2><dl class="serv">${t.s.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></section>

<section class="wrap split"><div><h2>${t.howH}</h2><ol class="how">${t.how.map(x => `<li><strong>${x[0]}</strong> ${x[1]}</li>`).join('')}</ol></div>
<div class="me"><h2>${t.meH}</h2><p>${t.me}</p></div></section>
</main>
<footer id="contact"><div class="wrap"><h2>${t.cH}</h2><p>${t.cP}</p>
<a class="mail" href="mailto:${MAIL}?subject=${encodeURIComponent(t.mailS)}">${MAIL}</a>
<p class="disc">Discord: <b>${DISCORD}</b> <button type="button" id="copy" data-ok="${t.copied}">${t.copy}</button><span role="status" id="st"></span></p></div></footer>
<script src="${r}site.js"></script>
</body></html>`;
}
for (const k in T) writeFileSync(new URL(T[k].dir + 'index.html', import.meta.url), page(k));
