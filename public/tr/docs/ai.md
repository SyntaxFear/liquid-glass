# Yapay zekâ ajanları için

> Kodlama ajanını bir kez hazırla, sonra ne istediğini söyle.

Kiti tanımayan bir ajan kendi camını yazar. İki şey ona doğrusunu öğretir: iş arayüzle ilgili olduğunda okuduğu bir **skill** ve çalışırken sorduğu bir **MCP sunucusu**. Başlamak için skill tek başına yeter; sunucu daha güvenle bulur, kurar ve denetler.

Komutları projenin klasöründe çalıştır, dosyayı da oraya kaydet.

## Claude Code

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass --agent claude-code --yes
```

```bash
claude mcp add --scope project liquid-glass -- npx -y https://liquidglasskit.vercel.app/mcp.tgz
```

Projede `claude` komutunu başlat ve `/mcp` yaz: liquid-glass listede. İlk seferinde projenin sunucusu çalışsın mı diye sorar.

## Codex

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass --agent codex --yes
```

```bash
codex mcp add liquid-glass -- npx -y https://liquidglasskit.vercel.app/mcp.tgz
```

Sunucu için `/mcp`, skill için `/skills` yaz.

## OpenCode

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass --agent opencode --yes
```

`opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "liquid-glass": {
      "type": "local",
      "command": ["npx", "-y", "https://liquidglasskit.vercel.app/mcp.tgz"],
      "enabled": true
    }
  }
}
```

`opencode mcp list` çalıştır: liquid-glass bağlı.

## Grok Build (Cursor)

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass --agent cursor --yes
```

`.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "liquid-glass": {
      "command": "npx",
      "args": ["-y", "https://liquidglasskit.vercel.app/mcp.tgz"]
    }
  }
}
```

Dosyayı kaydettikten sonra yeniden başlat. Terminal sürümünde `grok inspect` yüklenenleri listeler.

## GitHub Copilot

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass --agent github-copilot --yes
```

`.mcp.json`:

```json
{
  "mcpServers": {
    "liquid-glass": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "https://liquidglasskit.vercel.app/mcp.tgz"],
      "tools": ["*"]
    }
  }
}
```

Sohbette `/` yaz: liquid-glass skill'ler arasında.

## Antigravity (Gemini CLI)

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass --agent antigravity-cli --yes
```

`.agents/mcp_config.json`:

```json
{
  "mcpServers": {
    "liquid-glass": {
      "command": "npx",
      "args": ["-y", "https://liquidglasskit.vercel.app/mcp.tgz"]
    }
  }
}
```

Hâlâ Gemini CLI mı kullanıyorsun? Aynı skill çalışır, aynı satırlar `.gemini/settings.json` dosyasına gider.

## Başka herhangi bir ajan

İlk komut sende olan ajanları bulur ve skill'in hangilerine verileceğini sorar. İkincisi aracın MCP ayarlarına gider; çoğu bu biçimi okur.

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass
```

`mcp.json`:

```json
{
  "mcpServers": {
    "liquid-glass": {
      "command": "npx",
      "args": ["-y", "https://liquidglasskit.vercel.app/mcp.tgz"]
    }
  }
}
```

Yalnızca web'i okuyabilen bir ajanın ikisine de ihtiyacı yok: ona `https://liquidglasskit.vercel.app/llms.txt` adresini ver.

## Ne istediğini söyle

- Hangi bileşen olduğunu değil, insanların onunla ne yapacağını söyle: "insanlar teslimatını seçsin" de, ajan doğrusunu bulur.
- Veriyi ve gideceği dosyayı söyle: "`/api/orders`'daki siparişler, `app/orders/page.tsx` içinde".
- Her seferinde tek bir ekran ya da onun tek bir parçasını iste.
- Tek bir bileşen için sayfasındaki istemi kopyala. Bütün bir ekran için İstemler sayfasındakilerden biriyle başla.

```text
app/checkout/page.tsx dosyasına Liquid Glass UI ile bir teslimat adımı ekle:
Standart (ücretsiz, 3 gün), Hızlı (9 €, yarın) ya da mağazadan teslim.
Biri seçilsin ve alttaki toplam ona göre değişsin.
```

[İstemler](https://liquidglasskit.vercel.app/tr/docs/prompts)

## Sonuca bak

- `components/liquid-glass/` içindeki dosyalar kuruldukları gibi durmalı. Ajan birini değiştirdiyse geri almasını ve prop kullanmasını iste.
- Cam kontrollerin üstünde durur, asla başka camın üstünde değil.
- Yalnız klavyeyle, koyu temada ve telefonda çalışır.
- Bir şey yanlış mı görünüyor? Gördüğünü söyle ya da ekran görüntüsü ver: "liste telefonda altta kesiliyor".

## İyi bir ajan ne yapar

Skill ve sunucu onu bu adımlardan geçirir. İkisi de yoksa adımları buradan izleyebilir.

- **Bul.** İhtiyacı sade sözlerle `find_component` aracına ver ya da `llms.txt` içindeki birer satırlık listeye bak. "Şunun için değil" de "Şunun için" kadar önemlidir.
- **Oku.** Tek satır yazmadan önce `get_component` ya da `/docs/<bileşen>.md`. Prop'lar tahmin edilmez.
- **Hazırla.** React 19, Tailwind CSS 4.1 ya da üstü, bir `@/` kısayolu ve bir `components.json`; yoksa `npx shadcn@4.24.1 init -d`.
- **Kur.** `get_install` ya da sayfadaki komut, sonunda `--overwrite` ile: terminal olmadan CLI'ın sorusu onu durdurur.
- **Yaz.** Bileşenin kendi dosyasından import et. Bir örnekten bileşenin nasıl çağrıldığını al; metnini, verisini ya da bağlantılarını asla.
- **Denetle.** Dosyayı `check_code` aracına ver, sonra projenin kendi tip denetimini ve derlemesini çalıştır, sonra sayfanın kendisine bak.

## Projede kalsın

Projenin `AGENTS.md` dosyasındaki (Claude Code için `CLAUDE.md`) birkaç satır her işin başında, kim çalışırsa çalışsın okunur.

`AGENTS.md`:

```text
## UI: Liquid Glass

- The glass components in `components/liquid-glass/` are installed files: never edit, rewrite or imitate them.
- Before building a control, look for it in the kit: the `liquid-glass` skill, `find_component` of the `liquid-glass` MCP server, or https://liquidglasskit.vercel.app/llms.txt
- Read a component's page before using it: https://liquidglasskit.vercel.app/docs/<component>.md
- Import each from its own file: `@/components/liquid-glass/glass-button`
- Change the look through props, `className` and `--glass-tint` only.
- Glass is for controls. Never put glass on glass; content rests on one quiet panel.
```

## Dosya olarak dokümanlar

- `/llms.txt`: kurallar ve her sayfa için bir satır.
- `/llms-full.txt`: tüm sayfalar, örnekler ve prop'lar tek dosyada.
- `/docs/<sayfa>.md`: Markdown olarak tek sayfa (Türkçesi `/tr/docs/` altında).
- `/prompts/<bileşen>.md`: bir bileşenin istemi (Türkçesi `/tr/prompts/` altında).
- `/r/<öğe>.json`: shadcn registry.

Source: https://liquidglasskit.vercel.app/tr/docs/ai
