-- CreateTable
CREATE TABLE "elements" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR NOT NULL,
    "indonesian_name" VARCHAR NOT NULL,
    "description" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "elements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "monsters" (
    "id" BIGSERIAL NOT NULL,
    "elementId" INTEGER NOT NULL,
    "number" TEXT NOT NULL,
    "name" VARCHAR NOT NULL,
    "category" VARCHAR,
    "region" VARCHAR,
    "weight" VARCHAR,
    "height" VARCHAR,
    "releaseVersion" VARCHAR,
    "description" TEXT,
    "image" VARCHAR,
    "cardImage" VARCHAR,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "additionalElementId" INTEGER,
    "evolution" VARCHAR NOT NULL,
    "rarity" VARCHAR NOT NULL,
    "assets" TEXT[],
    "creatorId" INTEGER NOT NULL,
    "illustratorId" INTEGER NOT NULL,
    "releaseDate" DATE,
    "wave" VARCHAR,
    "avatar" VARCHAR,
    "artsImage" VARCHAR,
    "slug" VARCHAR NOT NULL,

    CONSTRAINT "monsters_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "creators" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR NOT NULL,
    "profilePicture" TEXT,
    "bio" TEXT,
    "portfolioUrl" TEXT,
    "socialMedia" JSONB,
    "country" TEXT,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "creators_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "illustrators" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR NOT NULL,
    "profilePicture" TEXT,
    "bio" TEXT,
    "portfolioUrl" TEXT,
    "socialMedia" JSONB,
    "country" TEXT,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "illustrators_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "site_stats" (
    "id" SERIAL NOT NULL,
    "total_visits" BIGINT NOT NULL DEFAULT 0,

    CONSTRAINT "site_stats_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_MonsterWeaknesses" (
    "A" INTEGER NOT NULL,
    "B" BIGINT NOT NULL,

    CONSTRAINT "_MonsterWeaknesses_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "monsters_slug_key" ON "monsters"("slug");

-- CreateIndex
CREATE INDEX "_MonsterWeaknesses_B_index" ON "_MonsterWeaknesses"("B");

-- AddForeignKey
ALTER TABLE "monsters" ADD CONSTRAINT "monsters_additionalElementId_fkey" FOREIGN KEY ("additionalElementId") REFERENCES "elements"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "monsters" ADD CONSTRAINT "monsters_elementId_fkey" FOREIGN KEY ("elementId") REFERENCES "elements"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "monsters" ADD CONSTRAINT "monsters_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "creators"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "monsters" ADD CONSTRAINT "monsters_illustratorId_fkey" FOREIGN KEY ("illustratorId") REFERENCES "illustrators"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MonsterWeaknesses" ADD CONSTRAINT "_MonsterWeaknesses_A_fkey" FOREIGN KEY ("A") REFERENCES "elements"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MonsterWeaknesses" ADD CONSTRAINT "_MonsterWeaknesses_B_fkey" FOREIGN KEY ("B") REFERENCES "monsters"("id") ON DELETE CASCADE ON UPDATE CASCADE;
