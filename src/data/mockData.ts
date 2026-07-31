import { Shipment, ShippingLane, HubLocation, JourneyMilestone } from '../types';

export const INITIAL_SHIPMENTS: Shipment[] = [
  {
    id: '1',
    trackingId: '#AT-984210',
    serviceType: 'Standard Air Freight',
    origin: 'Zurich, CH',
    destination: 'New York, USA',
    estimatedDelivery: 'Oct 24, 2026',
    status: 'In Transit',
    weight: '14.2 kg',
    sender: 'AeroTech Systems SA',
    recipient: 'Global Logistics Hub NY',
    events: [
      { time: 'Jul 30, 08:30 AM', location: 'Zurich Cargo Hub (ZRH)', description: 'Shipment accepted & security cleared', completed: true },
      { time: 'Jul 30, 11:15 AM', location: 'AirTrack Flight AT-402', description: 'In transit to JFK International', completed: true },
      { time: 'Jul 30, 04:00 PM', location: 'New York (JFK)', description: 'Arrived at destination customs hub', completed: false },
      { time: 'Pending', location: 'New York, USA', description: 'Out for final delivery', completed: false }
    ]
  },
  {
    id: '2',
    trackingId: '#AT-984215',
    serviceType: 'Express Global',
    origin: 'Frankfurt, DE',
    destination: 'London, UK',
    estimatedDelivery: 'Oct 22, 2026',
    status: 'Delivered',
    weight: '3.5 kg',
    sender: 'BioMed European Supply',
    recipient: 'St. Thomas Medical Center',
    events: [
      { time: 'Jul 29, 09:00 AM', location: 'Frankfurt Central Logistics', description: 'Package picked up by courier', completed: true },
      { time: 'Jul 29, 01:20 PM', location: 'London Heathrow Gateway', description: 'Customs cleared & dispatched', completed: true },
      { time: 'Jul 29, 03:45 PM', location: 'London, UK', description: 'Delivered - Signed by Reception', completed: true }
    ]
  },
  {
    id: '3',
    trackingId: '#AT-984219',
    serviceType: 'Local Cargo',
    origin: 'Munich, DE',
    destination: 'Berlin, DE',
    estimatedDelivery: 'Processing',
    status: 'Pending',
    weight: '28.0 kg',
    sender: 'Precision Engineering GmbH',
    recipient: 'Berlin Tech Center',
    events: [
      { time: 'Jul 30, 02:00 PM', location: 'Munich Processing Hub', description: 'Shipment label generated', completed: true },
      { time: 'Jul 30, 05:00 PM', location: 'Munich Warehouse', description: 'Awaiting departure batch', completed: false }
    ]
  },
  {
    id: '4',
    trackingId: '#AT-984222',
    serviceType: 'Secure Transport',
    origin: 'San Francisco, USA',
    destination: 'Tokyo, JP',
    estimatedDelivery: 'Oct 26, 2026',
    status: 'In Transit',
    weight: '8.4 kg',
    sender: 'Silicon Components Inc',
    recipient: 'Shinjuku MicroTech HQ',
    events: [
      { time: 'Jul 30, 06:00 AM', location: 'SFO Air Priority Depot', description: 'Container sealed & scanned', completed: true },
      { time: 'Jul 30, 10:30 AM', location: 'Pacific Route AT-808', description: 'In flight over Pacific Ocean', completed: true },
      { time: 'Pending', location: 'Haneda Airport (HND)', description: 'Scheduled arrival', completed: false }
    ]
  },
  {
    id: '5',
    trackingId: '#AT-984230',
    serviceType: 'Intl Courier',
    origin: 'Dubai, UAE',
    destination: 'Singapore, SG',
    estimatedDelivery: 'Oct 27, 2026',
    status: 'In Transit',
    weight: '5.1 kg',
    sender: 'Emirates Trade Logistics',
    recipient: 'Changi Logistics Depot',
    events: [
      { time: 'Jul 30, 07:15 AM', location: 'Dubai International (DXB)', description: 'Export manifest submitted', completed: true },
      { time: 'Jul 30, 01:00 PM', location: 'AirTrack Flight AT-901', description: 'Departed DXB', completed: true }
    ]
  },
  {
    id: '6',
    trackingId: '#AT-984244',
    serviceType: 'Sea Cargo',
    origin: 'Rotterdam, NL',
    destination: 'Sydney, AU',
    estimatedDelivery: 'Nov 12, 2026',
    status: 'Customs Hold',
    weight: '450.0 kg',
    sender: 'North Sea Marine Parts',
    recipient: 'Pacific Port Operations Sydney',
    events: [
      { time: 'Jul 28, 10:00 AM', location: 'Port of Rotterdam', description: 'Vessel loaded', completed: true },
      { time: 'Jul 30, 11:00 AM', location: 'Sydney Port Terminal', description: 'Customs documentation review hold', completed: false }
    ]
  }
];

export const IMAGES = {
  airFreight: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKJ9c3LZau6PuTJWO7o62BDxDgCJQ34SAyEWQL7ZeUas_Ef4tTA2RWqeEXTCeGu_jD2vz8eJG7KqOOESl24kpoqZFAoLPvmU3rWJ77WmqD5SGPtpuLpEjOAZofJI8xrOvRmUkT04Diw76xVaeorpn8kjOnLx2MkKTdG0stvIEHTp3vzu11DZGNF7y-MKquHNhMEtZcxN8OHEpNCTnQ4_4gpxOD1pAw1ranhzruDUHm7vMLQYVaEfy_Tg',
  cargoShipping: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQ2GhpHsALWZIxYTh72WNpZ1MuwJSb6MjhOTwdsz7s0Vb8n1pz1TEYuzvjJ_TOZkbmV6qhH_-4tDBsGEFt5VYhs2mUsMv4NbGXHTg1U-Lxv6V_OGLwmyFYe7GaGuHAoSpIGu7GdnEyPsPg5e5RLweTr0YLX08I28GGv-VgKfX--4yLx1QI36mGLcOHVxgvI5IaEda_DtfYDtT1PEUViquiHvlGLU55nap5782nxSXg9uhoEuP32QBJkQ',
  expressDelivery: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3lzJ9iwK3WdChgk3nxbzDY__HFKfxsKcKb_Hbb5uWnCISWMwMW1Y6YsLDJ7ZTrjC0uST5QiwFE-LLQFLoGb_iNCvc34XInuAWCsawQWdMxCkkyUfG7Lkvb4K30QnirbTVJWX6EWPH7vuicLu0cC18wR73b6wPf9OmGRv_QYTeg-JvAZ4j0TL3SybPvQWulOvbnn_0kS-NaBhKEnM1MJGwUjhueg9I-XkTQ01VJ4hE5JNcRCYBiHXkLg',
  intlCourier: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNqsE_tQdWurr0J-9PhK1a7jFOreu3eeoLDxx6aeJnAb1lM80G16A7cWH-taIlGfoxa0I9aLIQwLDyfeF2b8k6aI6791M396hQ75kuSbXHqRtLbs9CCqJZKm4Ge1z6XDnWilo1q6jwDB4REEIS3dN5m_PqnrmO6uLuwU4iqs6OGH1tkZRq3PIFdo80yYAo60Phr-xuGsRdSgRiQnZpoz5iK_TOf9tfghEhb78gBnNLRJDThEZMcLA_IQ',
  userAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjT_UGWeilNwn-PTNePNHAxD636dD8IOYkA7bzhSOrDf7scnxEMowFDEcqeTUudfXNug4BfwyTEqrd3tvPFhFVPaMI_c2Poel5uGGG4yhN_4DjwJ7p44NlT-1bkGM5v4lxoxpeUekWsfoPpWia4P5fYwNjfyQotTI5ZUhK5zvtZCzu2tRXBJum6vyDfy8uyq2Ls9xBa8KLZ3rwSKbWmT2BryBRVVqSsXHcbpHea3rBc__bKHtmJhTuAg',
  customers: [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDtFvq2j9TxXOHHdTd3AllM7GEqg6CsycM3AOmGrBGSdofhSPgj4tYh7dvHhX5T0bppvd-z-RxFkQas98v4jnJgQ6aE9Pxpy3gOuKBwqDjiFMs3vCiGW9z10cRVG7QNYhf2CqFiLOV5nK6kj9Pr7s14RiZLF1rfwLu0ZB0hVhppgFyZaljwUFT9XpWAHudgeE3k-3SwXeJguCNaW2SNIm55iwuOlwy1vGsZ8_VKACpG4A-qpFk0W0MAew',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCIk7QXJIKVz3FRwDy9TrspYAI_96PBBWzjukx_Cee1EW-a2Mv3EY88J84cuz_hJ5txj0yuenOcZQ0r5T5JKvc9J_vZVwjjxsSI4gtby8yq8FLbvBdZaeixBXrZzikV-l8uV2jVds1ImJe-Je3kLZyFuxMSXELOa827hrozNHUNhLkHW16Qsza0E0iXR6jnji56NK1FujaNRYDQrdJEuolzY1VEBuQarzPxi3SoFgJp5QMz8ilyNu-d8g',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBIoEtslFVvZphL6JKCsQUSjAEO3cbxJQZNc8lA3S_-U8geQyvDAu7-IBnHClXI-efE6yapxCnKv-dphd2c0LEPL5LV36EGrTTk_z6zKOsLHysJtuuZXd2rQNcq9NkB_fIUOtz9SIgZetRn1Kng7evO8DWzcs-fJj0TKKtbluV6dg3qlmsMLOJChdyf8EL52jw9dlKliNwqccWOh8LO9xA5HkmJmOHMR8igTbK0S6y09EM_lwMZR-6yZg'
  ],
  mapBg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtuaeUU9RiAZbeoxwiC2wHgnPbaNsHKIw7MI8QtQt2n8E2cL1g4bOFv5424ds_2OZPbqXUxb8sNFJ7ozyLqB9GEnj8j43Fgl8t2i_kmFHKw8hTlGT4I7XwU63SagD-3JGKc55C6PqqwfqvHy-6qE2lH0Y8HIePiBug-Hp-mHa5e4nDg9JpWWGfY2Y09VaU_KuvHlcieU-y2s35gF6V2htzXJ42lXH4xv_Kl42odIyPcvjIv8-klnxdJw',
  hqMap: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG5-e4J2iNZpM3wHRhrytDLzNJs8Q8v5R-Y00IMAuQxGDCqwQ0wskKRqeBMt3M97JQJGVSdDSgc94rEZlpdm44Ink11milcCzjd3kgeu-nFAUoobfUcGNfYaLs8xyU8qHyR0Nz7XftuuTjTH_JaCQwlq0o-YlLwEEFQFqe40mw6aV-9XNrmt_cCJ9jKLY9pU56DFoB587p5v6d8OOv1c1APeXVNot94gf7R0pnUJViNUOCn0ZpQR-e4A',
  flags: {
    USA: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLZ6J6k1LF3XFplAG5KnPLMCnMk_Pr2Ij1sj3P7xx6xlxmwIO9nV5JIFwjrUoJMHrEcnBGDYPysOIlsi3v36CPSnhnTRVWPUzM2GTL068g91q2Y_zZ4pAeZdaKHOhk7tRqSgEx5d7NTz9hONfSgWjCWLKRIQwNuzsPnIn2j7qZ00VLfh0kL9bGCNpP9MXjvPjBUA53W-ZT2Y5uDDNOl0SugyM0NMeCBF7os0PO797NjqN8ZLDpLNXwCg',
    UK: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSFC-oaP4AmKvPNvBcpwPpCKwQf9ROEl_178qLDqQfeSWJpq-F_ZUtnoi7a68DzZcMXggIsdFr0OEFWudxsvc_8HlCHD3joVngFK5fLRQq0i7MhC7AfAkkSPGinBTz2gHCQoW6wqjhEAndpst1Xrnnwow-KxMjpugsS3saFuTF7XDMg9JP9X_m4ENJcbRQKkFHS8Y964rsm0ZOnBSPSvHBLcDYB5PWt4azk2lmmPR1gbBVsdnBmE2u9g',
    UAE: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqC9bNieKpl1a7ntio5C0m2VcpjtJP3-IinsNYtXp_cs3By2lQCOgfEdeJVAluJ1JoVjmzkt_bwCH8-aSdWQkke6eVsbqwFFwb0hQ9XxeJ88uo0Nc9ScIuUFVhpEekpA7UXJCe36M2CEUvmx6uVGCAOrP84wdtebHtcGBbOCqZayBdzHHv-jUeJbL2aiAINFWSnClTH4YiAmWQrld3IgdR-XOXZEIk3WbeUPMuPYbdknkfYv1v_1RuHQ',
    Singapore: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDY5OdpNgHQ2A-rf8Eo0rN0ftqHdhfNfj4xeRFongvJRcmj-2WmdGPg7QFPydB1smbdmDuhkR8-A51hshtzctO23Rk14xBD1qqNYJPWPpqQB_dUU7hKVpIG2zfj-Pi7ppAYuBgoa4J99xcCoZCLsECPsz7zIvRpUpi15sFoIdAZNcijORd8CJUfPSblDdlX6_OzmhuBmRG8YEteVnAYyKe-nH4aTsbeyLvHmas3r6rlPXSyO_5AWlUcfQ'
  }
};

export const GLOBAL_HUBS: HubLocation[] = [
  {
    id: 'ny',
    name: 'New York Hub',
    code: 'JFK',
    city: 'New York',
    country: 'USA',
    topPercent: '35%',
    leftPercent: '22%',
    status: 'Operational 24/7',
    capacity: '94% Active'
  },
  {
    id: 'lhr',
    name: 'London Gateway',
    code: 'LHR',
    city: 'London',
    country: 'United Kingdom',
    topPercent: '30%',
    leftPercent: '48%',
    status: 'Operational 24/7',
    capacity: '88% Active'
  },
  {
    id: 'dxb',
    name: 'Middle East Hub',
    code: 'DXB',
    city: 'Dubai',
    country: 'UAE',
    topPercent: '45%',
    leftPercent: '58%',
    status: 'Operational 24/7',
    capacity: '91% Active'
  },
  {
    id: 'sin',
    name: 'SE Asia Hub',
    code: 'SIN',
    city: 'Singapore',
    country: 'Singapore',
    topPercent: '65%',
    leftPercent: '78%',
    status: 'Operational 24/7',
    capacity: '96% Active'
  }
];

export const TOP_SHIPPING_LANES: ShippingLane[] = [
  {
    id: 'transatlantic',
    title: 'TRANSATLANTIC EXPRESS',
    codePair: 'NY → LDN',
    fromCode: 'NY',
    toCode: 'LDN',
    transitTime: '2-3 Days',
    frequency: 'Daily Flights',
    capacityPercent: 80,
    capacityLabel: '80% CAPACITY',
    type: 'flight'
  },
  {
    id: 'eurasian',
    title: 'EURASIAN CARGO',
    codePair: 'FRA → SIN',
    fromCode: 'FRA',
    toCode: 'SIN',
    transitTime: '12-15 Days',
    frequency: 'Weekly',
    capacityPercent: 50,
    capacityLabel: '50% CAPACITY',
    type: 'sea'
  },
  {
    id: 'pacific',
    title: 'PACIFIC PRIORITY',
    codePair: 'SFO → TYO',
    fromCode: 'SFO',
    toCode: 'TYO',
    transitTime: '1-2 Days',
    frequency: '3x Daily',
    capacityPercent: 95,
    capacityLabel: '95% CAPACITY',
    type: 'flight'
  }
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '1998',
    title: 'The First Flight',
    description: 'Founded in Zurich with two regional aircraft and a vision to simplify cross-border trade between Europe and Asia.'
  },
  {
    year: '2007',
    title: 'Global Expansion',
    description: 'Established hubs in New York, Dubai, and Singapore, creating a truly 24/7 global operations network.'
  },
  {
    year: '2015',
    title: 'Digital Transformation',
    description: 'Launched our proprietary real-time tracking AI, giving customers unprecedented visibility into their supply chain.'
  },
  {
    year: '2024',
    title: 'Sustainability Lead',
    description: 'Committed to Net-Zero logistics by 2040, integrating electric fleets and sustainable aviation fuel (SAF).'
  }
];
