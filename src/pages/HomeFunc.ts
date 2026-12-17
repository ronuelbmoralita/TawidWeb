/* ============================================================
   HomeFunc.ts — Types + data for Home page
   ============================================================ */

// ── Image imports ──────────────────────────────────────────
import imgHome from '../assets/passenger/imgHome.png'
import imgNotification from '../assets/passenger/imgNotification.png'
import imgDeparture from '../assets/passenger/imgDeparture.png'
import imgSea from '../assets/passenger/imgSea.png'

// LGU / staff screenshots
import imgHomeLGU from '../assets/lgu/imgHomeLGU.png'
import imgRouteTrips from '../assets/lgu/imgRouteTrips.png'
import imgUsers from '../assets/lgu/imgUsers.png'
import imgVessels from '../assets/lgu/imgVessels.png'
import imgNotificationLgu from '../assets/lgu/imgNotificationLgu.png'
import imgSuspend from '../assets/lgu/imgSuspend.png'

// ── Types ──────────────────────────────────────────────────
export type Feature = {
    icon: string
    title: string
    desc: string
    img: string
}

export type LguFeature = {
    icon: string
    title: string
    desc: string
    img: string
}

export type RoadmapStatus = 'live' | 'soon' | 'later'

export type RoadmapGroup = {
    icon: string
    title: string
    items: readonly string[]
}

export type RoadmapPhase = {
    phase: string
    label: string
    status: RoadmapStatus
    split?: true
    groups?: readonly RoadmapGroup[]
    items?: readonly string[]
}

// ── Features section ───────────────────────────────────────
export const FEATURES: readonly Feature[] = [
    {
        icon: 'fa-calendar-alt',
        title: "See what's sailing today",
        desc: 'Live trip schedule, vessel name, and sailing status. No more checking social media.',
        img: imgHome
    },
    {
        icon: 'fa-water',
        title: 'Know the sea conditions',
        desc: 'Sea condition (Calm to Very Rough) with wave height to help you plan better.',
        img: imgSea
    },
    {
        icon: 'fa-bullhorn',
        title: 'Get the latest port updates',
        desc: 'Timely updates on delays, cancellations, and schedule changes at your port.',
        img: imgNotification
    },
    {
        icon: 'fa-bell',
        title: 'Never miss your boat',
        desc: 'Get an automatic reminder 30 minutes before departure so you never miss your sailing.',
        img: imgDeparture
    }
] as const

// ── LGU Partnership section ────────────────────────────────
export const LGU_FEATURES: readonly LguFeature[] = [
    {
        icon: 'fa-chart-simple',
        title: 'Your Port at a Glance',
        desc: "See today's trips, vessels, and port activity the moment your staff logs in.",
        img: imgHomeLGU
    },
    {
        icon: 'fa-route',
        title: 'Trip Management Made Simple',
        desc: 'Manage registered routes and organize ferry trips. Port staff can update trip schedules and sailing status from one dashboard.',
        img: imgRouteTrips
    },
    {
        icon: 'fa-ship',
        title: 'Vessel Information, Organized',
        desc: 'Manage registered vessels and their details in one place, so every boat is ready to assign to a trip.',
        img: imgVessels
    },
    {
        icon: 'fa-users',
        title: 'User Directory',
        desc: 'Keep track of every registered user in one centralized, organized directory.',
        img: imgUsers
    },
    {
        icon: 'fa-bell',
        title: 'Trip Notifications',
        desc: 'Passengers receive notifications for important trip changes, such as cancellations, trip resumptions, status changes, and updated departure schedules. Important information reaches them faster, so they can adjust their travel plans.',
        img: imgNotificationLgu // TODO: palitan ng notifications screenshot
    },
    {
        icon: 'fa-water',
        title: 'Suspend Operations',
        desc: 'Suspend operations across your entire port or a specific route with just one click. Nearby Tawid users will automatically receive notifications, keeping passengers informed when trips are affected.',
        img: imgSuspend // TODO: palitan ng sea advisory screenshot
    }
] as const

// ── Roadmap section ────────────────────────────────────────
export const ROADMAP: readonly RoadmapPhase[] = [
    {
        phase: 'Now',
        label: 'Live today',
        status: 'live',
        split: true,
        groups: [
            {
                icon: 'fa-user',
                title: 'Passengers',
                items: [
                    'Live trip schedules',
                    'Sea condition updates',
                    'Port advisories',
                    'Departure reminders'
                ]
            },
            {
                icon: 'fa-user-tie',
                title: 'Port Staff',
                items: [
                    'Manage schedules',
                    'Manage routes & boats',
                    'View passengers'
                ]
            }
        ]
    },
    {
        phase: 'Next',
        label: 'Coming soon',
        status: 'soon',
        items: [
            'Unified LGU dashboard for walk-in and cashless',
            'Online seat booking',
            'Cashless payment (GCash / Maya)',
            'Digital receipt',
            'QR code scanning for port operations'
        ]
    },
    {
        phase: 'Later',
        label: 'Exploring',
        status: 'later',
        items: [
            'More partner ports',
            'Multi-language support',
            'Promote local businesses through ads',
            'Passenger vouchers from ad revenue (lower fares)',
            'Boost coastal tourism'
        ]
    }
] as const

// ── About section ──────────────────────────────────────────
export const ABOUT_TAGS: readonly [string, string][] = [
    ['fa-rocket', 'Startup'],
    ['fa-code', 'Software Development'],
    ['fa-mobile-alt', 'Mobile Applications'],
    ['fa-users', 'Local Community']
] as const

export const ABOUT_PARAS: readonly React.ReactNode[] = [
    'Technology should move everyone forward, not leave local communities behind.',
    'LOOKAL is a technology startup focused on building practical digital solutions for local communities. We believe innovation should not be limited to big cities or large businesses. It should also solve everyday problems in towns and communities that deserve better access to technology.',
    'Tawid is where we begin. Built for municipal ports and the people who depend on them, Tawid brings ferry schedules, sea advisories, and important port updates together in one place, helping passengers plan their trips with confidence. Online booking and cashless payment will be available at participating ports once these services are enabled.',
    'Our mission is simple: to make technology more accessible, practical, and meaningful, starting with the communities that need it most.'
] as const