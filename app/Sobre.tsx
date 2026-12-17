// app/Sobre.tsx
import { translator, type LocalizedProps } from '@/lib/site-language'
import { ArrowRight, Leaf, MapPin, Mountain, Users } from 'lucide-react'
import React from 'react'

const socialLinks = [
  {
    name: "YouTube",
    iconSize: 28,
    href: "https://www.youtube.com/channel/UCxsspV2kPQ2UfOrWT0nfi-A",
    icon: "data:image/webp;base64,UklGRkAFAABXRUJQVlA4WAoAAAAQAAAAPwAAPwAAQUxQSAgDAAABAUZtI0lSUjW/5k949l4CEf2fAH5eSK60MrO1B4qC0y7AM6W9lRvJBYFcaLmYPPF5hpCA4P9uyYGISOIGJIT/95WICUg62LYdkqzn/auqZ49tW5Ft27YiR7YR27ZtRbZt26cH9f/vQVf9NZ2eJCImQBIJl1ttveLclWVZ2CAZZLBAYGGTvn3lvtt/lzKEtz16RUimpUW3CvD22Ve5ndA5BzLhHsM5roobp8lI0zOeenz80e92sOUUHCAq1CGYICeJUAdruoUW7nmc6erQQnwKBc+e/fCfDOPUGzxPAZ+NteD+JPPag32kybHAmEffwIE7Wjz9aBWZvk8ZzTCq4K/pieVTTzStVcapvzxLSgyrmXO1Xr3a6k3b0x+5mHKCzDAJwGGq2bppFaqJR5XIlCF0VqTVU8nqTQu7+u4PnMNC05OkDmQIcb6fSuZtmiYx3ieziNscP3bMksTQjRkbhZEmhJQDBxCn3mSnGXDIaRSoBeC8wjbT77QBSeqkvQDlOVCGCZbZdzkoO1JTxwJURpej581GHfJErvIGB8dS224NKau9QeR7AODIwnuvQbZBTZgu1QShZtmfUAbgJqmT1o4Fa6QiQ63+6zy3iIRfDg6JTLcSnaohUfj8eecwuaJtmgynkodX7x38DbkyqOm/6sIQA29f+RSFyTatBDgvQu3yx6vuRk506ybA5FcpVVy24p+ExFAq7+kw8sSGB3xcJrpX06iYerq8cse/HqdIplMxzbTQb/pM9UxLq8gZmOhYWmqGcT5teplau5hcBRKdy7tinmm6nV7cYcW6zJjUsl55u1T51qaRE6mLzz6jih4KFXz8Uah1WtHERstOBMZmf51hnX2cENdeleaCLTEsdOG1n/zxHxmBNcgaYDRg6vl3XwjHsAFFkzxlDkKC+N4PyAgreJBBsgMJBGaWRStcMrdQEyS+o1SsCoYx1iGkr20yRx9/E8D/kR2wsDACLEgSRhbw1JMkcgO3H77FSgtUCIwsG1lgIICFZVz88cFzxz5B4SwnxhjiyP8HAVZQOCASAgAA8AwAnQEqQABAAD51NpVIJKKiISgUCqiQDoljAMhTrz/a34GK00beJsAzoZMWByg2aV6W9gPoofsYrtrmbs741QIDVJ/RLHJg7/aStxa5do+i9s6MkzWSarvPsr/3oY8zmM7RFCm4kJrwtkPGPhYgAAD+/aXI034ahq+N9pTqYeU18xYyNv47bhg3R/akaKWlAxhKc5bY8W14u3uitcDVhPL1yG0JPGF5aI7QEHoOOzjX4DRmm6NR5BLkYjtg+kEpvgHHjTU+cpkB31p0cd2gqP2QczlEI6OXa9/X5E5Q1EyfjvlOnQAKs6PMdmcBO55xCBMyQm4DNeTHGgA7GNXXXMrrEhyfr0k650cH+QB4aivY0uE8nk2TXA5sptLZhtQOA8v3wuVKBrCL/e+WXrb/w7s854GyHn7IRnPH0OaB74B2/Wtv7nYOrJPeWv4IAbTZtGR8mKpIgpvnvvtwkcywIvMKmmGn7W4sB+A0H2qMqqdCPbbPUaqxQ66E1tG56r5nVPAg/ANMjDkyM9SNWGkGuBK85pPi6xEKzkzxTabN8+nW+/bD4h7+XNCIjbujBq2ExB/Al1TUnSDr3R8pptJubP7I6rMoSOOto9MLr+67ch2ff2oA2MJaKXdubQ6CZR5ag1DXrhCA5WANAokrD5eCeOmJV+11e4V4eYcxe9d57BOQEym2zF4Mk+Ks+qAgyntagAA="
  },
  {
    name: "Instagram",
    iconSize: 24,
    href: "https://www.instagram.com/geoparquecaiua/",
    icon: "data:image/webp;base64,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"
  },
  {
    name: "Facebook",
    iconSize: 24,
    href: "https://www.facebook.com/people/Geoparque-Caiu%C3%A1/61551064623617/",
    icon: "data:image/webp;base64,UklGRsAFAABXRUJQVlA4WAoAAAAQAAAAPwAAPwAAQUxQSF8DAAANoEXbtilJWufcF9G2bdu23f1n27Zt27Zt/tm2y3bEu2d/RET2eC9bnxExAfy/6RLzbrDa4nNM0yzckvPn5dfXKrXZaJ8l6C0019GvPlGj1FrkwumgzDgGmHmrscfd9UmtnY4gZ5si0VuJaUbXJrWOXJUyTcaE9z7/ZbzAyp3Wy56pa2rtu1SmSANueJLuYoXVZKqLt9fcOScVD18OltSRcgMw1cM0zWWUNM7/hCKipLtbfbw8jHajuO7PpBbg1kWAqKW3Z905vHjnAS8BpxSQKSejrh470m6Wx5ECvGS+JSYPS63vMVSPnHaQiufxNlie9+xlwKGJEh518DzPbDh3mwWeF7kF2mEyPOU0jjqalidPNvozApRuZFIxuWMADe6oyYLk9GMTSOV6Vk7BxAEJgQ29kppOT/gwTJhWVxQDdx7oYTLAVI8CaIEQsxD+4URrARKppJ4yeidAbkGnMtV7R5/DwWR0NaIqsxJKWpP3wZAFuRt4VCTNORuN8WMx1MuYYd7JMpgiDfiNiv3c7QVTEI1e4UlrXk8CzDTF6U9UdDKEhYdLjdylyGYgusRMx51c0cGhAsOAYXgAQ2Y3egrUpuLpQK3STI2PX7aAsFvmXqdlhpBPa+GvVBUe6YjnPZsKEIgB+/xkCFJseENu8FxVhmxAZBAedJoGICCzLbnx2+9VOUazTBmU6SozgaHp1weepWqZTKLvEqCkDYgmT1TWaXQa0cU8AFPsoHKy7wdVJoM2GRDdFQCKaVcHniXlikxJl6zrRPrh9G89MM128mLZjNwkmnqSyi1cC88EzkKbHTgJ4EZIQCLwr0cRVX2/aMuzcJctNWCkEVMuVYZJYEU0HyeVVZ1wysy4gbC2ARStpkgGULz/tgVVv3DWBtOEt1fcNkxdMOQvfdFA+vpbauBfPDWGYKHdZHQ1Eenmr9t0WlB5uEHKk/MXp5qYMhBBDUMA5qAuMiBE3R1wif4ro6d1mGr39yjrg+pn9HcZqJusX/RVBqh+BrgEGIBH7fpqIBP9UtYhzOiHBpAMiGz01xiBYMx03i9kMOWO481i6uEYptoluaa7ZFpwCFeK2v0xdzZlOpPLB1HzbK/7xpC6QPHOJMv1gkk7rrvVDCE52ITnn8NUMzHinOdGAAECEP9dAQBWUDggOgIAAJAMAJ0BKkAAQAA+dTSTRySjIaEoDKiQDolAGa0t4S3bZ87xps28Oftz6QGaPf3djvfwMNR59ebjmVtf3eqLkMyqTxdWjrbqDNGSsrWXMg+AXVxz8y+xpb+HOjadIZbUoR5EGNPjLkAZBCpLoMAA/v4G4nB6aRXyfDo67yx51n/H1NWG874X/bBCmvl52cPQRWbvCeV4ZwqoUqAm6EG8RocZgHagIakdKkkhWsusRclnh8uTd+YYxXvx1oq+C37x3u+utfRzSFcYsQlww52H5/3Ay7HzvIZ1jKnugfyxMC33/28f//btUQtJZeFF0kDRij1qrpAExH/tieFs5/4OwG0UXd4bBkLTRZy0AHFUW9qvVMlLc6DHWQ1mMPsdOgC/7NJYL1a9OXaGdgSgsDQzzPiYjpDKPGO2ebGGVIxCuDSxfRyOlqRhY2GNKBRCXf/abt3mJv8ZneGL/G9yg/KFe086oJ7uR739+JRX/9NQ/YZtxR4+Abtq0Je9TRwPiQiuqTxGHbYH6bCV+N3oJBZnJknE/i10JtcwbcS3WNtyDMZvgjEB7W6Nvhnvm80myrOYneU+wWTTsP6fvmq/Xv6dz7pCGkeUS9mQu/r1+pPkIz+Kd++4LT+XshZOl0bu+HES1igNopMw76g2G2XMvZjS5+9iTvYDGS5c1/lh9sGEYe8pY9+fh6ellz6JEyN2lStWa0ahLQdVEC/J76OyGsXCT2cnliIM/xz5NgPI31HNrB3zuqjaE4qlgAAAAA=="
  }
]

function Sobre({ locale }: LocalizedProps) {
  const t = translator(locale)
  return (
    <section
      id="sobre"
      className="py-16 md:py-24 bg-stone-50 w-full flex flex-col items-center"
    >
      <div className="container px-4 md:px-6 flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-emerald-900 mb-4">
          {t("Sobre o Geoparque Caiuá")}
        </h2>
        <p className="max-w-2xl text-gray-700 mb-12">
          {t("O território do Geoparque Caiuá reúne cachoeiras, fósseis e paisagens marcantes do noroeste do Paraná. Seu objetivo é conservar esse patrimônio e incentivar a educação e o turismo na região.")}
        </p>
        <div className="w-full max-w-2xl aspect-video mb-4">
          <iframe
            className="w-full h-full rounded-lg"
            src="https://www.youtube.com/embed/51wK_LU4hac?autoplay=1&mute=1"
            title={t("Apresentação - História do Geoparque Caiuá")}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>

        <div className="mb-12 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span className="font-bold tracking-tight text-emerald-800">{t("Conheça mais sobre nós!")}</span>
          <div className="flex items-center">
            {socialLinks.map(({ name, href, icon, iconSize }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("Geoparque Caiuá no {name}", { name })}
                className="grid size-10 place-items-center rounded-lg transition-colors hover:bg-stone-200 focus-visible:outline-emerald-700"
              >
                <img src={icon} alt="" width={iconSize} height={iconSize} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-4 max-sm:w-full">
          {[
            {
              icon: <MapPin className="h-8 w-8 text-emerald-600" />,
              title: t("Municípios"),
              value: '4',
            },
            {
              icon: <Mountain className="h-8 w-8 text-emerald-600" />,
              title: t("Geossítios"),
              value: '4',
            },
            {
              icon: <Leaf className="h-8 w-8  text-emerald-600" />,
              title: t("Sítios de Geodiversidade"),
              value: '8',
            },
            {
              icon: <Users className="h-8 w-8 text-emerald-600" />,
              title: t("Visitas Anuais"),
              value: '20K+',
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm"
            >
              {stat.icon}
              <h3 className="mt-4 text-3xl font-bold text-emerald-800">
                {stat.value}
              </h3>
              <p className="text-gray-600">{stat.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Sobre
