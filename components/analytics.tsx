"use client"

import { useEffect } from 'react'
import Script from 'next/script'

export function Analytics() {
  useEffect(() => {
    // Google Analytics
    if (process.env.NEXT_PUBLIC_GA_ID) {
      // @ts-ignore
      window.dataLayer = window.dataLayer || []
      function gtag(...args: any[]) {
        // @ts-ignore
        window.dataLayer.push(args)
      }
      // @ts-ignore
      window.gtag = gtag
    }

    // Meta Pixel
    if (process.env.NEXT_PUBLIC_META_PIXEL_ID) {
      // @ts-ignore
      !(function (f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
        if (f.fbq) return
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
        }
        if (!f._fbq) f._fbq = n
        n.push = n
        n.loaded = !0
        n.version = '2.0'
        n.queue = []
        t = b.createElement(e)
        t.async = !0
        t.src = v
        s = b.getElementsByTagName(e)[0]
        s.parentNode?.insertBefore(t, s)
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js')
      // @ts-ignore
      fbq('init', process.env.NEXT_PUBLIC_META_PIXEL_ID)
      // @ts-ignore
      fbq('track', 'PageView')
    }

    // TikTok Pixel
    if (process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID) {
      // @ts-ignore
      !(function (w: any, d: any, t: any) {
        w.TiktokAnalyticsObject = t
        var ttq = (w[t] = w[t] || [])
        ;(ttq.methods = ['a', 'ab', 'ad', 'ae', 'aj', 'al', 'an', 'ap', 'ar', 'aw', 'ay']),
          (ttq.setAndDefer = function (t: any, e: any) {
            t[e] = function () {
              t.push([e].concat(Array.prototype.slice.call(arguments, 0)))
            }
          })
        for (var i = 0; i < ttq.methods.length; i++) {
          ttq.setAndDefer(ttq, ttq.methods[i])
        }
        ttq.instance = function (t: any) {
          for (var e = ttq._i[t] || [], n = 0; n < e.length; n++) ttq[e[n]] = e[n]
          return ttq
        }
        ttq.load = function (e: any, n: any) {
          var i = 'https://analytics.tiktok.com/i18n/pixel/events.js'
          ;(ttq._i = ttq._i || {}),
            (ttq._i[e] = []),
            (ttq._i[e]._u = i),
            (ttq._t = ttq._t || {}),
            (ttq._t[e] = +new Date()),
            (ttq._o = ttq._o || {}),
            (ttq._o[e] = n || {})
          var o = document.createElement('script')
          ;(o.type = 'text/javascript'), (o.async = !0), (o.src = i + '?sdkid=' + e + '&lib=' + t)
          var a = document.getElementsByTagName('script')[0]
          a.parentNode?.insertBefore(o, a)
        }
        ttq.load(process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID)
        ttq.page()
      })(window, document, 'tiktok')
    }
  }, [])

  return (
    <>
      {process.env.NEXT_PUBLIC_GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
            `}
          </Script>
        </>
      )}
    </>
  )
}

