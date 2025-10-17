export default function Home() {
  const drops = [
    {
      name: "Witchy Sour Nebulas",
      vibe: "UV-reactive shards",
      price: "$16",
      flavor: "galaxy grape + phantom citrus",
      badge: "midnight drop",
      gradient: "from-purple-500/70 via-fuchsia-500/70 to-cyan-400/60",
      accent: "bg-fuchsia-400/30 text-fuchsia-200",
      blurb:
        "Hyper-sour shards that crackle in the dark. Comes with sticker pack + glow fork.",
    },
    {
      name: "Pumpkin Pop Fizz",
      vibe: "spicy soda chews",
      price: "$12",
      flavor: "pumpkin spice cola",
      badge: "best seller",
      gradient: "from-orange-500/70 via-amber-400/60 to-pink-400/60",
      accent: "bg-orange-500/20 text-orange-200",
      blurb:
        "Tiny cubes packed with chili pop rocks and a caramel cola core. TikTok made us overstock.",
    },
    {
      name: "Moonlit Mochi Skulls",
      vibe: "soft chew pillows",
      price: "$18",
      flavor: "black sesame latte",
      badge: "limited",
      gradient: "from-slate-200/30 via-indigo-300/30 to-slate-900/40",
      accent: "bg-indigo-400/20 text-indigo-200",
      blurb:
        "Plush mochi bitten into sparkly salted caramel. Comes chilling in a reusable coffin tin.",
    },
  ];

  const combos = [
    {
      title: "Afterlight Binge Kit",
      detail: "streaming marathon survival pouch + neon tongue tattoos",
      price: "$44",
    },
    {
      title: "Campus Haunt Pack",
      detail: "mini cauldrons w/ QR invites + ghost pepper lollies",
      price: "$58",
    },
    {
      title: "POV: Trick-or-Chill",
      detail: "as seen on Reels — gummy eyeballs + velvet scrunchie",
      price: "$39",
    },
    {
      title: "Skater Coven Drop",
      detail: "pumpkin mochi + holographic grip tape decals",
      price: "$66",
    },
  ];

  const experiences = [
    {
      heading: "Glow Lab pop-up",
      detail: "Free candy mixing sessions every Friday in October.",
    },
    {
      heading: "Creator collabs",
      detail: "Limited drops with @neonwitch & @candycrypt.",
    },
    {
      heading: "Same-night delivery",
      detail: "Select cities get 4-hour broomstick shipping.",
    },
  ];

  const testimonials = [
    {
      name: "Nova Reyes",
      tag: "content sorcerer",
      quote:
        "Hex & Sugar is the only candy brand that nails the vibe. Packaging glows on stream and flavors slap.",
    },
    {
      name: "Jax Onyx",
      tag: "DJ / candy critic",
      quote:
        "The Pumpkin Pop Fizz literally crackles with the drop. Crowd goes feral when we toss them mid-set.",
    },
    {
      name: "Mara & Lune",
      tag: "roommates / coven co-founders",
      quote:
        "Their bundles made our dorm haunt the place to be. Bonus: the tins are now crystal storage.",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden px-6 pb-24 pt-12 md:px-12 lg:px-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -right-10 h-64 w-64 rounded-full bg-fuchsia-500/30 blur-3xl" />
        <div className="absolute bottom-10 left-0 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute top-1/2 right-1/3 h-48 w-48 -translate-y-1/2 rounded-full bg-orange-400/10 blur-2xl" />
      </div>

      <span className="float-slow pointer-events-none absolute left-4 top-20 text-5xl md:text-6xl lg:text-7xl">
        🕸️
      </span>
      <span className="float-slow pointer-events-none absolute right-12 top-32 text-6xl delay-300">
        🍬
      </span>
      <span className="float-slow pointer-events-none absolute bottom-24 right-8 text-5xl delay-500">
        👻
      </span>

      <div className="relative mx-auto max-w-6xl">
        <nav className="mb-16 flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.4em] text-fuchsia-200">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-fuchsia-400 to-cyan-400 shadow-[0_0_25px_rgba(255,77,255,0.65)]" />
            Hex & Sugar
          </div>
          <div className="hidden items-center gap-8 text-sm font-medium text-gray-200/70 md:flex">
            <a className="hover:text-white transition" href="#drops">
              drops
            </a>
            <a className="hover:text-white transition" href="#bundles">
              bundles
            </a>
            <a className="hover:text-white transition" href="#experiences">
              experiences
            </a>
          </div>
          <button className="rounded-full bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-400 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-950 shadow-[0_12px_35px_rgba(128,0,128,0.4)] transition hover:scale-105">
            shop now
          </button>
        </nav>

        <section className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-slate-950/70 via-slate-900/50 to-slate-950/80 p-10 shadow-[0_40px_80px_rgba(5,0,20,0.6)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,77,255,0.22),transparent_55%)]" />
          <div className="relative flex flex-col gap-14 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-fuchsia-200">
                new drop live ✦ limited 72h
              </p>
              <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                Spookify your sweet tooth with{" "}
                <span className="bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                  neon-infused candy spells
                </span>
              </h1>
              <p className="text-balance text-lg text-gray-300 md:text-xl">
                Limited-edition Halloween candy engineered for midnight snack
                runs, backyard raves, and haunted house premieres. Crafted in
                micro batches, served with QR-coded lore, and wrapped in
                collectible tins.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-fuchsia-500/90 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-slate-900 transition hover:scale-105">
                  <span className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-400 opacity-0 transition group-hover:opacity-100" />
                  <span className="relative">shop bundles</span>
                  <span className="relative text-lg">✨</span>
                </button>
                <button className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:border-fuchsia-400 hover:text-fuchsia-200">
                  watch tasting
                </button>
              </div>
              <div className="grid gap-6 text-sm text-gray-300 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.35em] text-fuchsia-200">
                    trending
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    #1 on CandyTok
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    48M views in the last 7 days
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.35em] text-cyan-200">
                    community
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    120K+
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Discord coven members trading flavors
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.35em] text-orange-200">
                    eco flex
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    compostable wraps
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Printed with soy-based neon ink
                  </p>
                </div>
              </div>
            </div>
            <div className="relative isolate flex w-full max-w-xs flex-col gap-6 rounded-3xl border border-white/15 bg-white/5 p-6 text-xs uppercase tracking-[0.35em] text-fuchsia-100 lg:max-w-sm">
              <div className="absolute -top-10 right-4 h-28 w-28 rounded-full bg-fuchsia-500/40 blur-2xl" />
              <div className="absolute -bottom-10 left-5 h-32 w-32 rounded-full bg-cyan-300/20 blur-3xl" />
              <p className="relative text-[0.55rem] font-semibold text-white">
                tonight&apos;s tasting lineup
              </p>
              <div className="relative flex flex-col gap-4 text-white">
                <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-slate-900/80 px-4 py-3">
                  <span className="text-xs tracking-[0.3em] text-fuchsia-200">
                    07:00 pm
                  </span>
                  <span className="text-sm font-bold uppercase tracking-[0.3em]">
                    neon nibs
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-slate-900/80 px-4 py-3">
                  <span className="text-xs tracking-[0.3em] text-emerald-200">
                    09:30 pm
                  </span>
                  <span className="text-sm font-bold uppercase tracking-[0.3em]">
                    scream sip
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-slate-900/80 px-4 py-3">
                  <span className="text-xs tracking-[0.3em] text-orange-200">
                    11:11 pm
                  </span>
                  <span className="text-sm font-bold uppercase tracking-[0.3em]">
                    witch whip
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="drops" className="mt-24 space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-fuchsia-200">
                seasonal drops
              </p>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                Midnight candy engineered for Gen Z palates
              </h2>
            </div>
            <a
              className="inline-flex items-center gap-2 text-sm font-semibold text-fuchsia-200 transition hover:text-white"
              href="#bundles"
            >
              View bundles →
            </a>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {drops.map((drop) => (
              <article
                key={drop.name}
                className="glass-card relative overflow-hidden rounded-3xl p-6"
              >
                <div
                  className={`absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-gradient-to-br ${drop.gradient} blur-3xl`}
                />
                <div className="relative flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.35em] ${drop.accent}`}
                    >
                      {drop.badge}
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {drop.price}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{drop.name}</h3>
                  <p className="text-xs uppercase tracking-[0.35em] text-fuchsia-100">
                    {drop.vibe}
                  </p>
                  <p className="text-sm text-gray-300">{drop.blurb}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-gray-400">
                    flavor: {drop.flavor}
                  </p>
                  <button className="mt-auto inline-flex items-center justify-center rounded-full border border-white/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-white transition hover:border-fuchsia-300 hover:text-fuchsia-200">
                    add to ritual
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="bundles"
          className="mt-24 grid gap-10 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl lg:grid-cols-[1.3fr_1fr]"
        >
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-200">
              curated bundles
            </p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              TikTok-approved bundles built for parties, dorm hangs, and road
              trips
            </h2>
            <p className="text-sm text-gray-300 md:text-base">
              Every bundle ships with a moodboard zine, AR filter access, and a
              holographic sticker set. New bundles unlock every Sunday at
              11:11pm ET.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {combos.map((combo) => (
                <div
                  key={combo.title}
                  className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-5"
                >
                  <div className="absolute -top-10 -right-6 h-24 w-24 rotate-12 rounded-full bg-fuchsia-400/20 blur-2xl" />
                  <div className="relative flex flex-col gap-2">
                    <h3 className="text-lg font-semibold text-white">
                      {combo.title}
                    </h3>
                    <p className="text-sm text-gray-300">{combo.detail}</p>
                    <div className="flex items-center justify-between pt-2 text-xs uppercase tracking-[0.3em] text-gray-400">
                      <span>bundle</span>
                      <span className="text-fuchsia-200">{combo.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950/80 via-slate-900/70 to-slate-950/80 p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(91,248,198,0.25),transparent_55%)]" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.35em] text-fuchsia-200">
                  drop alert
                </p>
                <h3 className="text-2xl font-bold text-white">
                  Midnight Candy Club
                </h3>
                <p className="text-sm text-gray-300">
                  Subscribe for secret menu drops, glitchy coupons, and AR
                  scavenger hunts that unlock free candy stashes.
                </p>
              </div>
              <form className="mt-8 space-y-3">
                <div className="rounded-full border border-white/20 bg-slate-950/60 px-4 py-3 text-xs uppercase tracking-[0.3em] text-gray-400 transition focus-within:border-fuchsia-400 focus-within:text-white">
                  <input
                    className="w-full bg-transparent text-sm font-medium text-white placeholder:text-gray-500 focus:outline-none"
                    type="email"
                    placeholder="enter email for midnight alerts"
                    required
                  />
                </div>
                <button className="w-full rounded-full border border-fuchsia-400/60 bg-fuchsia-500/90 px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-slate-950 transition hover:scale-[1.02]">
                  join the coven ✶
                </button>
              </form>
            </div>
          </div>
        </section>

        <section
          id="experiences"
          className="mt-24 grid gap-8 md:grid-cols-[1.2fr_1fr]"
        >
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.35em] text-orange-200">
              experiences
            </p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              IRL + URL experiences to keep the haunt going all season
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {experiences.map((experience) => (
                <div
                  key={experience.heading}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-sm font-semibold text-white">
                    {experience.heading}
                  </p>
                  <p className="mt-2 text-sm text-gray-300">
                    {experience.detail}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-3xl border border-dashed border-fuchsia-400/50 bg-white/5 p-6 text-sm text-gray-300">
              Scan the QR in every order for mini games, playlist drops, and
              AR filters that reveal hidden codes for free refills.
            </div>
          </div>
          <div className="glass-card relative overflow-hidden rounded-3xl p-8">
            <div className="absolute -top-16 right-6 h-36 w-36 rounded-full bg-fuchsia-400/20 blur-3xl" />
            <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-slate-950/70 to-transparent" />
            <div className="relative flex flex-col gap-6">
              <p className="text-xs uppercase tracking-[0.3em] text-fuchsia-200">
                livestream data
              </p>
              <div className="grid gap-4 text-sm text-gray-300">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 px-5 py-4">
                  <span className="uppercase tracking-[0.35em] text-fuchsia-100">
                    avg viewers
                  </span>
                  <span className="text-xl font-bold text-white">18.2K</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 px-5 py-4">
                  <span className="uppercase tracking-[0.35em] text-cyan-100">
                    sold during stream
                  </span>
                  <span className="text-xl font-bold text-white">846 kits</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 px-5 py-4">
                  <span className="uppercase tracking-[0.35em] text-orange-100">
                    chat spells cast
                  </span>
                  <span className="text-xl font-bold text-white">12.4K</span>
                </div>
              </div>
              <button className="mt-2 rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-white transition hover:border-fuchsia-300 hover:text-fuchsia-200">
                rsvp to next streaming ritual →
              </button>
            </div>
          </div>
        </section>

        <section className="mt-24 space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-cyan-200">
                community receipts
              </p>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                The coven speaks
              </h2>
            </div>
            <a
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition hover:text-white"
              href="#"
            >
              Read more reviews →
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <p className="text-lg font-semibold text-white">
                  “{testimonial.quote}”
                </p>
                <div className="mt-6 text-sm uppercase tracking-[0.3em] text-gray-400">
                  <p className="text-white">{testimonial.name}</p>
                  <p>{testimonial.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-28 rounded-3xl border border-white/10 bg-gradient-to-r from-slate-950/80 via-purple-950/50 to-slate-950/80 p-10 text-center shadow-[0_30px_90px_rgba(10,0,35,0.6)]">
          <div className="mx-auto max-w-3xl space-y-6">
            <p className="text-xs uppercase tracking-[0.4em] text-fuchsia-200">
              stay spooky
            </p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Drop your @ to unlock the Hex & Sugar playlist, wallpaper pack,
              and secret menu.
            </h2>
            <form className="mx-auto flex max-w-xl flex-col gap-4 sm:flex-row">
              <input
                className="w-full rounded-full border border-white/20 bg-slate-950/70 px-5 py-4 text-sm font-medium text-white placeholder:text-gray-500 focus:border-fuchsia-300 focus:outline-none"
                type="text"
                placeholder="@witchyhandle"
                required
              />
              <button className="candy-highlight rounded-full px-6 py-4 text-xs font-semibold uppercase tracking-[0.35em] text-slate-950 transition hover:scale-105">
                claim perks
              </button>
            </form>
          </div>
        </section>

        <footer className="mt-20 flex flex-col items-center gap-4 text-xs uppercase tracking-[0.35em] text-gray-500">
          <div className="flex items-center gap-3 text-gray-300">
            <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
            Hex & Sugar — haunted candy concept lab
          </div>
          <p>© {new Date().getFullYear()} Stay sweet, stay spooky.</p>
        </footer>
      </div>
    </main>
  );
}
