# Giriş

> React için cam bileşenleri. Dosyayı kopyala, demoda gördüğünün aynısını al.

Liquid Glass UI, WebGL2 ile çizilen React bileşenleridir. Her biri, diğerlerinin yapmadığı tek bir işi yapar. Bir npm paketi değil: dosyaları projene kopyalarsın ve artık senindir.

[Tüm bileşenler](https://liquidglasskit.vercel.app/tr/docs/components)

## Nasıl çalışır

- **Tek motor.** Sayfadaki cam yüzeyleri tek bir WebGL2 bağlamı çizer, düz TypeScript dosyalarında, grafik kütüphanesi olmadan; yalnızca topuzlar ve yuvalar (Slider, Switch, Checkbox, Radio Group, Progress ve onlar gibi yapılanlar) kendi çizicisini kullanır, o da aynı düz WebGL2 ile ikinci bir bağlamdır. Bir bileşenin davranışa (klavye, odak, formlar, ARIA) ihtiyacı varsa, o UI SDK'dan gelir.
- **Senin DOM'un.** Cam, senin öğelerinin arkasındaki bir tuvaldir; her router, her stil ve kendi işaretlemen çalışmaya devam eder.
- **Dururken bedava.** Çizim döngüsü yalnız bir yay hareket ederken çalışır, hiçbir şey kıpırdamıyorsa tamamen durur.

## Tarayıcı desteği

Cam WebGL2 ister; güncel masaüstü ve mobil tarayıcılarda vardır. Yoksa ya da ilk kare çizilene dek her bileşen sade CSS görünümünü korur: asla boş bir kutu değil. Hareketi azalt açıksa yaylar durur, rozetteki yazı akmaz.

## Tek kural

Dosyaları birebir kopyala. Görünüm gölgelendiricinin ve yayların tam değerlerinde yaşar. Özelleştirmeyi prop ve sınıf adlarıyla yap, motoru düzenleyerek değil.

Source: https://liquidglasskit.vercel.app/tr/docs/introduction
