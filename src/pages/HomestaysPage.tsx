import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  Utensils,
} from 'lucide-react';
import {
  buildEmailUrl,
  buildWhatsAppUrl,
  CONTACT_INFO,
  HOMESTAY_HIGHLIGHTS,
  HOMESTAY_LOCATIONS,
  IMAGES,
  type PageRoute,
} from '../data/priTravelsData';
import { ResilientImage } from '../components/ResilientImage';

interface HomestaysPageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
  onEnquireHomestay: (locationName: string) => void;
}

const REGION_FILTERS = ['All Locations', 'South Coast', 'Hill Country', 'Cultural Triangle'] as const;

export function HomestaysPage({ onNavigate, onEnquireHomestay }: HomestaysPageProps) {
  const [regionFilter, setRegionFilter] = useState<(typeof REGION_FILTERS)[number]>('All Locations');

  const filteredLocations =
    regionFilter === 'All Locations'
      ? HOMESTAY_LOCATIONS
      : HOMESTAY_LOCATIONS.filter((loc) => {
          if (regionFilter === 'South Coast') {
            return loc.location === 'Ambalangoda' || loc.location === 'Galle';
          }
          if (regionFilter === 'Hill Country') {
            return loc.location === 'Ella' || loc.location === 'Nuwara Eliya';
          }
          return loc.location === 'Kandy' || loc.location === 'Sigiriya';
        });

  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-deep-ocean-blue text-white py-20 lg:py-24">
        <ResilientImage
          src={IMAGES.homestayFamily}
          alt="Welcoming Sri Lankan host family greeting travellers at a traditional home"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-light-tertiary text-light-on-tertiary px-4 py-1.5 font-label text-[12px] font-semibold">
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Experience Sri Lanka Like a Local</span>
            </span>
            <h1 className="font-display text-[32px] lg:text-[48px] leading-[40px] lg:leading-[56px] font-bold text-balance">
              Homestay Experiences – Stay with Local Families in Sri Lanka
            </h1>
            <p className="font-body text-[16px] lg:text-[18px] leading-[28px] text-sand-50 text-pretty">
              Step beyond standard hotels and guesthouses. Stay in welcoming, privately hosted Sri Lankan family homes, share homemade meals, learn local customs, and explore nearby sights with genuine island warmth.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onEnquireHomestay('Sri Lanka')}
                className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-6 py-3 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                <span>Enquire About Homestays</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Hello PRI Travels, I would like to ask about available Homestay Experiences with local families in Sri Lanka.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-light-tertiary text-light-on-tertiary px-6 py-3 font-label text-[14px] font-semibold hover:bg-gold-100 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Concept & Highlights */}
      <section className="bg-light-surface py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/3]">
              <ResilientImage
                src={IMAGES.homestayCoastal}
                alt="Traditional southern Sri Lankan home veranda"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/3] mt-6">
              <ResilientImage
                src={IMAGES.homestayFood}
                alt="Homemade Sri Lankan rice and curry family meal"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
              Why Choose a Sri Lankan Homestay
            </span>
            <h2 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-light-primary">
              Warmth, Home Cooking &amp; Cultural Connection
            </h2>
            <p className="font-body text-[15px] leading-[26px] text-light-on-surface-variant">
              For both international travellers and local explorers, staying with a Sri Lankan family offers comfortable, affordable accommodation paired with unforgettable everyday hospitality—from learning how spice-rich curries are prepared to discovering quiet neighbourhood temples and coastal paths.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {HOMESTAY_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-light-surface-container-low border border-light-outline-variant/60 flex flex-col gap-1.5"
                >
                  <div className="flex items-center gap-2 text-light-secondary font-title text-[14px] font-semibold">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-light-primary">{item.title}</span>
                  </div>
                  <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Example Homestay Destinations Across Sri Lanka */}
      <section className="bg-warm-sand py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
                Example Homestay Destinations
              </span>
              <h2 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-light-primary">
                Where You Can Stay Across Sri Lanka
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-warm">
                Below are example regions where PRI Travels arranges family homestay experiences. Contact our team with your travel dates and we will match you with a suitable welcoming host family.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {REGION_FILTERS.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setRegionFilter(region)}
                className={`px-4 py-2 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  regionFilter === region
                    ? 'bg-deep-ocean-blue text-white'
                    : 'bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-primary-container'
                }`}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredLocations.map((hs) => (
              <article
                key={hs.id}
                className="group bg-light-surface rounded-2xl overflow-hidden border border-light-outline-variant shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="h-52 w-full overflow-hidden">
                    <ResilientImage
                      src={hs.image}
                      alt={hs.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2.5">
                    <span className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-light-secondary">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{hs.regionLabel}</span>
                    </span>
                    <h3 className="font-headline text-[24px] leading-[32px] font-semibold text-light-primary">
                      {hs.location}
                    </h3>
                    <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                      {hs.description}
                    </p>
                    <p className="pt-1 font-body text-[12px] text-light-primary font-medium">
                      {hs.culturalMoments.join(' · ')}
                    </p>
                  </div>
                </div>

                <footer className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onEnquireHomestay(hs.location)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-secondary text-white px-5 py-2.5 font-label text-[13px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello PRI Travels, I would like to enquire about Homestay Experiences in ${hs.location}, Sri Lanka.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-light-primary text-light-primary px-4 py-2.5 font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Homestay Enquiry Banner */}
      <section className="bg-light-surface py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-deep-ocean-blue text-white rounded-3xl p-8 sm:p-10 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl flex flex-col gap-2">
              <span className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-sunset-gold uppercase tracking-wider">
                <Utensils className="w-4 h-4" aria-hidden="true" />
                <span>Combine Homestays &amp; Private Touring</span>
              </span>
              <h2 className="font-headline text-[26px] lg:text-[32px] font-bold">
                Ask About Homestay Availability for Your Dates
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-sand-50">
                Tell us which regions of Sri Lanka you plan to visit and whether you prefer coastal family homes, misty hill-country hospitality, or village cultural stays.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onEnquireHomestay('Sri Lanka')}
                className="inline-flex items-center gap-2 rounded-full bg-light-tertiary text-light-on-tertiary px-6 py-3 font-label text-[14px] font-semibold hover:bg-gold-100 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Send Trip Enquiry</span>
              </button>
              <a
                href={buildEmailUrl(
                  'Homestay Experience Enquiry — PRI Travels',
                  `Hello PRI Travels,\n\nI would like to ask about Homestay Experiences with local families in Sri Lanka.\nPreferred locations:\nTravel dates:\nNumber of guests:`
                )}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 text-white px-5 py-3 font-label text-[14px] font-semibold hover:bg-ocean-700 transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('packages')}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 text-white px-5 py-3 font-label text-[14px] font-semibold hover:bg-ocean-700 transition-colors cursor-pointer"
              >
                <span>View Tour Packages</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
