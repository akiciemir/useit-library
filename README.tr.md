<a id="readme-top"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]

<br />
<div align="center">
  <h3 align="center">useit-library</h3>

  <p align="center">
    Birçok yazarın ajan skill'leri; konulara ayrılmış, lisansları ve kaynaklarıyla birlikte.
    <br />
    <a href="skills/README.md"><strong>Skill'lere göz at »</strong></a>
    <br />
    <br />
    <a href="https://github.com/akiciemir/useit-library/issues/new?labels=bug">Sorun Bildir</a>
    &middot;
    <a href="https://github.com/akiciemir/useit-library/issues/new?labels=removal">Kaldırma İste</a>
    <br />
    <a href="README.md">English</a> | Türkçe
  </p>
</div>

<details>
  <summary>İçindekiler</summary>
  <ol>
    <li><a href="#proje-hakkında">Proje Hakkında</a></li>
    <li><a href="#kullanım">Kullanım</a></li>
    <li><a href="#güvenlik">Güvenlik</a></li>
    <li><a href="#skill-bildirme-veya-kaldırma">Skill Bildirme veya Kaldırma</a></li>
    <li><a href="#useit-ile-ilişkisi">useit ile İlişkisi</a></li>
    <li><a href="#katkıda-bulunma">Katkıda Bulunma</a></li>
    <li><a href="#lisans">Lisans</a></li>
    <li><a href="#iletişim">İletişim</a></li>
    <li><a href="#teşekkürler">Teşekkürler</a></li>
  </ol>
</details>

## Proje Hakkında

Skill, kod ajanına tek bir işi öğreten, içinde `SKILL.md` dosyası bulunan bir klasördür. Bu depo 32 alan ve 266 konu altında 10.000 skill listeler. 65 GitHub deposundan gelen 7.996 skill'in dosyaları da buradadır. Diğerleri yalnızca bağlantısıyla listelenir; bunun başlıca nedeni, lisanslarının yeniden dağıtıma açıkça izin vermemesidir.

* **Üçüncü taraf içerik:** Bu skill'leri başkaları yazdı. Burada incelenmiş veya onaylanmış değildirler.
* **Sabitlenmiş kaynaklar:** Her kayıt, geldiği commit'e bağlantı verir.
* **Yalnızca açık lisanslar:** Dosyalar yalnızca lisans metni yeniden dağıtıma izin veriyorsa buradadır: MIT, MIT-0, Apache-2.0, BSD, ISC, CC0 veya CC BY 4.0.

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

## Kullanım

[skills/README.md](skills/README.md) sayfasından başla. Her alanın, skill'lerini tabloda gösteren bir sayfası vardır. Bir skill'i kullanmak için önce oku, sonra klasörünü ajanının skill klasörüne kopyala, örneğin `~/.claude/skills/<ad>/`.

```text
skills/<group>/<topic>/<owner>__<repo>__<name>/SKILL.md
skills/<group>/README.md
index/<group>.jsonl
notices/<owner>__<repo>.txt
categories.json
licenses.lock.json
```

`index/` programlar içindir: her satırda `id`, `name`, `topics`, `license`, `risk`, `source`, `files` ile `path` veya dosyaların neden burada olmadığını söyleyen `reason` alanlarını taşıyan bir JSON nesnesi bulunur. Dosyaları burada olmayan skill'lerde `license` yalnızca kaynağın belirttiği bilgidir.

Görseller, yazı tipleri ve diğer ikili dosyalar, boş ve çok büyük dosyalar, git denetim dosyaları ve `CLAUDE.md` gibi ajan yönerge dosyaları alınmadı; bu yüzden bazı skill'lerde eksik parça olabilir. Kaynak bağlantısı özgün hâline götürür.

Yollar en fazla 180 karakterdir. Windows'ta kısa yollu bir klasöre klonla.

Testler Node.js 24 ister, paket istemez: `node tests/test.ts`

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

## Güvenlik

Skill, dosya değiştirebilen ve komut çalıştırabilen bir ajana verilen yönergedir. Kullanmadan önce oku.

Dosyalar yalnızca statik olarak, useit'in tarayıcısıyla tarandı: bilinen zararlı komutların, gizli metnin ve prompt injection'ın kalıpları ile kimlik bilgisi biçimleri arandı. Hiçbir şey çalıştırılmadı. Böyle bir tarama her şeyi yakalamaz ve atlatılabilir. Tarayıcının engellediği skill'ler tamamen dışarıda bırakıldı. Uyarı alan skill'ler `index/` içinde `"risk": "warn"` ve nedenleriyle, tabloda ise notla gösterilir.

Birçok güvenlik skill'i, sistem sahibinin izin verdiği testler için saldırıları anlatır. Antivirüs yazılımları bu dosyaları bildirebilir.

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

## Skill Bildirme veya Kaldırma

Bir skill zararlıysa, lisansı veya yazar bilgisi yanlışsa ya da sana aitse ve kaldırılmasını istiyorsan `id` değeriyle [issue aç](https://github.com/akiciemir/useit-library/issues/new). Issue içine kimlik bilgisi yapıştırma. Yazarların gerekçe göstermesi gerekmez. Skill'in metnindeki bir sorun, kaynak deposuna bildirilmelidir.

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

## useit ile İlişkisi

[useit](https://github.com/akiciemir/useit), kod ajanlarının doğru skill'i bulup yüklemesini sağlar. useit'in `src/library/` altındaki üreteci, buradaki `skills/`, `index/`, `notices/` klasörlerini ve iki JSON dosyasını useit'in indirdiği skill'lerden oluşturur. useit'in bu depoya ihtiyacı yoktur ve onu okumaz: burası insanların göz atması için hazırlanmış kopyadır.

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

## Katkıda Bulunma

[CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bak.

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

## Lisans

Her skill, yazarının lisansını korur: `index/` içindeki `license` alanına ve `notices/` içindeki metinlere bak. Bu depo için yazılan dosyalar MIT Lisansı altındadır. Ayrıntılar [LICENSE.md](LICENSE.md) dosyasında.

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

## İletişim

Emir Akıcı - [akici.is-a.dev](https://akici.is-a.dev) - [@akiciemir](https://github.com/akiciemir)

Proje Bağlantısı: [https://github.com/akiciemir/useit-library](https://github.com/akiciemir/useit-library)

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

## Teşekkürler

* `notices/` içinde adı geçen skill yazarları
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)
* [Img Shields](https://shields.io)

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

[contributors-shield]: https://img.shields.io/github/contributors/akiciemir/useit-library.svg?style=for-the-badge
[contributors-url]: https://github.com/akiciemir/useit-library/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/akiciemir/useit-library.svg?style=for-the-badge
[forks-url]: https://github.com/akiciemir/useit-library/network/members
[stars-shield]: https://img.shields.io/github/stars/akiciemir/useit-library.svg?style=for-the-badge
[stars-url]: https://github.com/akiciemir/useit-library/stargazers
[issues-shield]: https://img.shields.io/github/issues/akiciemir/useit-library.svg?style=for-the-badge
[issues-url]: https://github.com/akiciemir/useit-library/issues
