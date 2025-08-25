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
