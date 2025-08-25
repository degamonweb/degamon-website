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

// TODO: Ubah menjadi dinamis sebelum deployment
export default function MonsterCardsWrapper() {
  return (
    <div className="monster-cards-wrapper">
      <div className="monster-cards-grid-wrapper">
        {Array(1)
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
