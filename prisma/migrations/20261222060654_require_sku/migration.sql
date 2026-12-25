/*
  Warnings:

  - Made the column `sku` on table `menus` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `menus` MODIFY `sku` VARCHAR(20) NOT NULL;
