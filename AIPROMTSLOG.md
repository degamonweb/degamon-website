# Catatan Log Prompt AI

## Styling section chose-monster

```tsx
// chose-monster.tsx
import ChoseYourMonster from "./chose-your-monster";
import HomePagination from "./home-pagination";
import MonsterCardsWrapper from "./monster-cards-wrapper";

export default function ChoseMonster() {
  return (
    <section className="chose-monster-section">
      <div className="running-text-section"></div>
      <div className="content-section">
        <div className="content-subsection">
          <ChoseYourMonster />
          <MonsterCardsWrapper />
          <div className="pagination-wrapper">
            <HomePagination />
          </div>
        </div>
      </div>
    </section>
  );
}
```

```tsx
// chose-your-monster.tsx
"use client";

import {
  CaretDownIcon,
  ChartDonutIcon,
  CompassRoseIcon,
  DiamondsFourIcon,
  FunnelSimpleIcon,
  HeartBreakIcon,
} from "@phosphor-icons/react";

export default function ChoseYourMonster() {
  return (
    <div className="chose-your-monster">
      <div className="flex justify-between">
        <div className="flex gap-[10px]">
          <div className="p-[6px] w-[30px] h-[30px]">
            <CompassRoseIcon width={18} height={18} weight="fill" />
          </div>
          <div className="">Pilih monster andalanmu!</div>
        </div>
        <div className="">Lihat selengkapnya</div>
      </div>
      <div className="flex justify-between">
        <div className="flex gap-[16px]">
          <button className="btn">
            <DiamondsFourIcon width={24} height={24} />
            <span>Elemen</span>
            <CaretDownIcon width={16} height={16} weight="bold" />
          </button>
          <button className="btn">
            <ChartDonutIcon width={24} height={24} />
            <span>Statistik</span>
            <CaretDownIcon width={16} height={16} weight="bold" />
          </button>
          <button className="btn">
            <HeartBreakIcon width={24} height={24} />
            <span>Kelemahan</span>
            <CaretDownIcon width={16} height={16} weight="bold" />
          </button>
        </div>
        <div className="">
          <button className="btn">
            <FunnelSimpleIcon width={24} height={24} />
            <span>Urutkan Berdasarkan</span>
            <CaretDownIcon width={16} height={16} weight="bold" />
          </button>
        </div>
      </div>
    </div>
  );
}
```

```tsx
// monster-cards-wrapper.tsx

"use client";

import {
  DropIcon,
  FireIcon,
  HeartbeatIcon,
  HeartIcon,
  LeafIcon,
  LightningIcon,
  MagicWandIcon,
  ShieldIcon,
  ShieldStarIcon,
  SwordIcon,
  WindIcon,
} from "@phosphor-icons/react";

export default function MonsterCardsWrapper() {
  return (
    <div className="monster-cards-wrapper">
      <div className="monster-cards-grid-wrapper">
        {Array(8)
          .fill(null)
          .map((_, i) => (
            <div key={i} className="monster-card">
              <div className="monster-card-image">
                <div className="flex justfy-between">
                  <div className="monster-card-label">Segera Hadir</div>
                  <div className="monster-card-like-btn">
                    <HeartIcon width={14} height={14} />
                    <span>100</span>
                  </div>
                </div>
              </div>
              <div className="monster-card-details">
                <div className="flex justify-between">
                  <div className="monster-name">Lumery</div>
                  <div className="flex gap-[5px]">
                    <div className="complete-label-element">
                      <LeafIcon width={16} height={16} />
                    </div>
                    <div className="complete-label-element">
                      <LightningIcon width={16} height={16} />
                    </div>
                  </div>
                </div>
                <div className="monster-card-stats">
                  <div className="monster-card-stats-title">Statistik</div>
                  <div className="monster-card-stats-grid-wrappers">
                    <div className="monster-card-stats-item">
                      <HeartbeatIcon width={16} height={16} weight="fill" />
                      <span>2500</span>
                    </div>
                    <div className="monster-card-stats-item">
                      <SwordIcon width={16} height={16} weight="fill" />
                      <span>2500</span>
                    </div>
                    <div className="monster-card-stats-item">
                      <MagicWandIcon width={16} height={16} weight="fill" />
                      <span>2500</span>
                    </div>
                    <div className="monster-card-stats-item">
                      <WindIcon width={16} height={16} weight="fill" />
                      <span>2500</span>
                    </div>
                    <div className="monster-card-stats-item">
                      <ShieldIcon width={16} height={16} weight="fill" />
                      <span>2500</span>
                    </div>
                    <div className="monster-card-stats-item">
                      <ShieldStarIcon width={16} height={16} weight="fill" />
                      <span>2500</span>
                    </div>
                  </div>
                </div>
                <div className="monster-card-weaknesses">
                  <div className="flex flex-col gap-[10px]">
                    <div className="monster-card-weaknesses-title">
                      Kelemahan
                    </div>
                    <div className="flex gap-[10px]">
                      <div
                        className={`worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] ${"bg-fireElementLabel-bgColorTrasnparent/30"} border-[1px] ${"border-fireElement-color"}`}>
                        <FireIcon
                          width={16}
                          height={16}
                          className={`${"text-fireElement-color"}`}
                        />
                        <span
                          className={`font-sans-paragraph text-xs leading-4 ${"text-fireElement-color"}`}>
                          Api
                        </span>
                      </div>
                      <div
                        className={`worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] ${"bg-waterElementLabel-bgColorTrasnparent/30"} border-[1px] ${"border-waterElement-color"}`}>
                        <DropIcon
                          width={16}
                          height={16}
                          className={`${"text-waterElement-color"}`}
                        />
                        <span
                          className={`font-sans-paragraph text-xs leading-4 ${"text-waterElement-color"}`}>
                          Air
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
```

```tsx
// home-pagination.tsx

"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

export default function HomePagination() {
  return (
    <div className="home-pagination">
      <button className="pagination-left-btn">
        <ArrowLeftIcon width={24} height={24} weight="bold" />
      </button>
      <div className="pagination-dots-wrapper">
        <div className="pagination-dot">
          <div className="pagination-dot-core"></div>
        </div>
        <div className="pagination-dot">
          <div className="pagination-dot-core"></div>
        </div>
        <div className="pagination-dot">
          <div className="pagination-dot-core"></div>
        </div>
        <div className="pagination-dot">
          <div className="pagination-dot-core"></div>
        </div>
      </div>
      <button className="pagination-right-btn">
        <ArrowRightIcon width={24} height={24} weight="bold" />
      </button>
    </div>
  );
}
```
