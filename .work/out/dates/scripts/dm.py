R=[
('bg-current/8 px-4 text-base font-medium outline-none focus-visible:outline-2 focus-visible:outline-[#3291FF] sm:text-sm','bg-current/10 px-4 text-base font-medium outline-none focus-visible:outline-2 focus-visible:outline-[#3291FF]'),
("""              <button
                key={value}
                type="button"
""","""              <GlassSoftButton
                key={value}
                size="lg"
                iconOnly
                variant={(event.tone ?? 'blue') === value ? 'quiet' : 'bare'}
"""),
("""                className="group/tone grid size-10 cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-[#3291FF] aria-pressed:bg-current/10"
""",""),
("              </button>\n","              </GlassSoftButton>\n"),
]
