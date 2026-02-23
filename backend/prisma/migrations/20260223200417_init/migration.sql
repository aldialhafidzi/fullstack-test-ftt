/*
  Warnings:

  - A unique constraint covering the columns `[leadId]` on the table `Sentiment` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "Sentiment" DROP CONSTRAINT "Sentiment_leadId_fkey";

-- CreateIndex
CREATE UNIQUE INDEX "Sentiment_leadId_key" ON "Sentiment"("leadId");

-- AddForeignKey
ALTER TABLE "Sentiment" ADD CONSTRAINT "Sentiment_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
