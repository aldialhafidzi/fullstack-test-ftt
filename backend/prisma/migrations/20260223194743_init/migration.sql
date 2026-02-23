-- AlterTable
ALTER TABLE "Lead" ADD COLUMN     "comment" TEXT;

-- CreateTable
CREATE TABLE "Sentiment" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "sentiment" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Sentiment_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Sentiment" ADD CONSTRAINT "Sentiment_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE CASCADE ON UPDATE CASCADE;
