'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqList: FAQItem[] = [
  {
    question: 'What is an IP address?',
    answer:
      'An IP address (Internet Protocol address) is a unique identifier assigned to every device connected to the Internet. It allows devices to send and receive data across the web or within a local network. Your IP address can reveal your approximate location and your Internet service provider (ISP).',
  },
  {
    question: 'How does an IP address work?',
    answer:
      'When your device connects to the Internet, your Internet Service Provider (ISP) assigns it an IP address. This address acts like a return address for data—allowing websites, apps, and services to send information back to you.',
  },
  {
    question: 'What is a private IP address?',
    answer:
      'A private IP address is assigned to devices within a local network, like your home or office WiFi. These are not directly accessible from the Internet and are used for internal communication.',
  },
  {
    question: 'What is the difference between IPv4 and IPv6?',
    answer:
      'IPv4 uses 32-bit addresses (e.g., 192.168.1.1), while IPv6 uses 128-bit addresses (e.g., 2600:...). IPv6 was created to solve IPv4 exhaustion and offers better performance and security.',
  },
  {
    question: 'Is my IP address static or dynamic?',
    answer:
      'Most users have dynamic IPs that change over time. Static IPs remain constant and are usually used for servers or custom networking setups.',
  },
  {
    question: 'Should I hide my IP address?',
    answer:
      'Hiding your IP can improve privacy, especially on public networks. VPNs and proxy servers help mask your real IP.',
  },
  {
    question: 'Can someone find me with my IP?',
    answer:
      'Not directly. Your IP may reveal your city or ISP, but not your home address or identity.',
  },
  {
    question: 'How do I protect my IP address?',
    answer:
      'Use a VPN, avoid suspicious links, and be cautious on public WiFi. These practices can prevent your IP from being exposed.',
  },
];

export function IpInfoFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto mt-12">
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">IP Address FAQs</h2>
      <div className="space-y-4">
        {faqList.map((faq, index) => (
          <div
            key={index}
            className="bg-white border border-blue-200 rounded-lg shadow-sm"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full px-4 py-3 text-left text-blue-800 font-medium hover:bg-blue-50 focus:outline-none"
            >
              {faq.question}
            </button>
            {openIndex === index && (
              <div className="px-4 pb-4 text-gray-700">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
