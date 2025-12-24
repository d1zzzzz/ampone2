"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Card } from '@/components/ui/card'

const faqs = [
  {
    question: 'Is this allowed by Spotify?',
    answer: 'Yes. We use Spotify\'s official advertising platform (Spotify Ad Studio) to run ads to real listeners. All our methods comply with Spotify\'s Terms of Service. We never use bots, fake streams, or any prohibited tactics.',
  },
  {
    question: 'Do you use bots?',
    answer: 'Absolutely not. We only run ads to real Spotify users through Spotify\'s official advertising platform. Every stream, listener, and save comes from genuine user engagement. We are completely transparent about our methods.',
  },
  {
    question: 'Can you guarantee Discover Weekly?',
    answer: 'No, and anyone who promises that is misleading you. Discover Weekly is an editorial playlist curated by Spotify\'s algorithm. We optimize for algorithmic discovery (Radio, Mixes, algorithmic playlists), but we cannot guarantee editorial placement. We focus on what we can control: reaching real listeners who might engage with your music.',
  },
  {
    question: 'What results should I expect?',
    answer: 'Results vary based on your music, budget, and goals. Typical outcomes include: increased monthly listeners, streams from Radio/Mixes, improved save rates, and algorithmic discovery. We provide transparent reporting so you can see exactly what\'s happening. We don\'t promise viral growth, but we do build repeatable discovery systems.',
  },
  {
    question: 'What do you need from me?',
    answer: 'We need: your Spotify artist link, the track link you want to promote, your goals (listeners, saves, algorithmic discovery, etc.), and your budget. For ongoing campaigns, we may ask for additional creative assets or feedback on performance.',
  },
  {
    question: 'What if my song isn\'t ready?',
    answer: 'That\'s okay! We can help you plan your campaign for when your song is ready. You can also use our Starter package to set up targeting and strategy in advance. Just let us know your timeline when you submit your free custom plan.',
  },
  {
    question: 'How does billing/refunds work?',
    answer: 'Starter packages are one-time payments. Discovery and Full Scale campaigns are monthly subscriptions with no long-term contracts. If we can\'t run your campaign (e.g., your song isn\'t eligible), we\'ll refund you. If we miss a deadline, we\'ll refund that portion. See our Refund Policy for full details.',
  },
  {
    question: 'How fast can you start?',
    answer: 'For Starter packages, we deliver setup within 48 hours. For ongoing campaigns, we typically launch within 3-5 business days after receiving all materials and approval. Rush delivery may be available for an additional fee.',
  },
]

export function FAQ() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-shadow-lg mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto">
          Transparent answers to common questions about our process and what to expect.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <Card className="glow-card p-6 md:p-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold text-gray-900">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-700">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>
      </div>
    </section>
  )
}

