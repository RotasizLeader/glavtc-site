# GLA VTC Site

GLA VTC tanitim sitesi icin WordPress tabanli local gelistirme ortami.

## Local Baslatma

```bash
cp .env.example .env
docker compose up -d
```

Site:

```text
http://localhost:8090
```

WordPress kurulum ekranindan sonra Bricks lisansi ve tema/plugin dosyalari admin panelden yuklenir.

## Notlar

- `wp-content/uploads/` git'e girmez.
- `.env`, backup, SQL dump ve zip dosyalari git'e girmez.
- Hub projesinden tamamen ayridir.

