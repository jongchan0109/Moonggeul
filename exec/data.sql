CREATE DATABASE  IF NOT EXISTS `moonggeul` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `moonggeul`;
-- MySQL dump 10.13  Distrib 8.0.40, for Win64 (x86_64)
--
-- Host: i12b206.p.ssafy.io    Database: moonggeul
-- ------------------------------------------------------
-- Server version	8.4.4

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `current_shory_essay_keywords`
--

DROP TABLE IF EXISTS `current_shory_essay_keywords`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `current_shory_essay_keywords` (
  `short_essay_id` bigint NOT NULL,
  `current_keyword` varchar(255) DEFAULT NULL,
  KEY `FK7shjktwv6mr7lvhktjwi7ly83` (`short_essay_id`),
  CONSTRAINT `FK7shjktwv6mr7lvhktjwi7ly83` FOREIGN KEY (`short_essay_id`) REFERENCES `short_essays` (`short_essay_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `essay_comments`
--

DROP TABLE IF EXISTS `essay_comments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `essay_comments` (
  `essay_comment_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `content` varchar(255) DEFAULT NULL,
  `essay_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`essay_comment_id`),
  KEY `FKb7rl8pkwlx41yvn325vuti42o` (`essay_id`),
  KEY `FKn4jkuwevf84kgx5970b8wriv3` (`user_id`),
  CONSTRAINT `FKb7rl8pkwlx41yvn325vuti42o` FOREIGN KEY (`essay_id`) REFERENCES `essays` (`essay_id`),
  CONSTRAINT `FKn4jkuwevf84kgx5970b8wriv3` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `essay_likes`
--

DROP TABLE IF EXISTS `essay_likes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `essay_likes` (
  `essay_like_id` bigint NOT NULL AUTO_INCREMENT,
  `essay_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`essay_like_id`),
  KEY `FKjkhdkycaa5aiyh03uq4jr89cn` (`essay_id`),
  KEY `FK8u7r3t7sicjgi3rq0al6nvy1o` (`user_id`),
  CONSTRAINT `FK8u7r3t7sicjgi3rq0al6nvy1o` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `FKjkhdkycaa5aiyh03uq4jr89cn` FOREIGN KEY (`essay_id`) REFERENCES `essays` (`essay_id`)
) ENGINE=InnoDB AUTO_INCREMENT=186 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `essays`
--

DROP TABLE IF EXISTS `essays`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `essays` (
  `essay_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `content` text,
  `is_draft` bit(1) DEFAULT NULL,
  `sentence` varchar(255) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`essay_id`),
  KEY `FKcgjttkq76iaxxsxcs7g6vt5dh` (`user_id`),
  CONSTRAINT `FKcgjttkq76iaxxsxcs7g6vt5dh` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=65 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `follows`
--

DROP TABLE IF EXISTS `follows`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `follows` (
  `follow_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `from_user_id` bigint DEFAULT NULL,
  `to_user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`follow_id`),
  KEY `FKq3p7bn58m0d429tt9y998posw` (`from_user_id`),
  KEY `FKeu9xok1bsf64gftb3jct86v2j` (`to_user_id`),
  CONSTRAINT `FKeu9xok1bsf64gftb3jct86v2j` FOREIGN KEY (`to_user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `FKq3p7bn58m0d429tt9y998posw` FOREIGN KEY (`from_user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=194 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `keywords`
--

DROP TABLE IF EXISTS `keywords`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `keywords` (
  `keyword_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `word` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`keyword_id`)
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `notification_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `content` varchar(255) DEFAULT NULL,
  `is_raed` bit(1) DEFAULT NULL,
  `notification_type` enum('FOLLOW','LIKE') DEFAULT NULL,
  `target_id` bigint DEFAULT NULL,
  `target_type` enum('ESSAY','NOVEL','PARAGRAPH','SHORT_ESSAY') DEFAULT NULL,
  `url` varchar(255) DEFAULT NULL,
  `receiver_id` bigint DEFAULT NULL,
  `sender_id` bigint DEFAULT NULL,
  PRIMARY KEY (`notification_id`),
  KEY `FK9kxl0whvhifo6gw4tjq36v53k` (`receiver_id`),
  KEY `FK13vcnq3ukas06ho1yrbc5lrb5` (`sender_id`),
  CONSTRAINT `FK13vcnq3ukas06ho1yrbc5lrb5` FOREIGN KEY (`sender_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE,
  CONSTRAINT `FK9kxl0whvhifo6gw4tjq36v53k` FOREIGN KEY (`receiver_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=699 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `novel_comments`
--

DROP TABLE IF EXISTS `novel_comments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `novel_comments` (
  `novel_comment_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `content` varchar(255) DEFAULT NULL,
  `novel_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`novel_comment_id`),
  KEY `FK2ide1dhsvsk9yftuq37i9wfkr` (`novel_id`),
  KEY `FKarwfg3hm97lh018d1adr0s5c0` (`user_id`),
  CONSTRAINT `FK2ide1dhsvsk9yftuq37i9wfkr` FOREIGN KEY (`novel_id`) REFERENCES `novels` (`novel_id`),
  CONSTRAINT `FKarwfg3hm97lh018d1adr0s5c0` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `novel_likes`
--

DROP TABLE IF EXISTS `novel_likes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `novel_likes` (
  `novel_like_id` bigint NOT NULL AUTO_INCREMENT,
  `novel_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`novel_like_id`),
  KEY `FK5b6fmyhtavewlgxfv9rmu52kn` (`novel_id`),
  KEY `FK2l13oh3l6ap6b3vpyk4pu2q9r` (`user_id`),
  CONSTRAINT `FK2l13oh3l6ap6b3vpyk4pu2q9r` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `FK5b6fmyhtavewlgxfv9rmu52kn` FOREIGN KEY (`novel_id`) REFERENCES `novels` (`novel_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `novels`
--

DROP TABLE IF EXISTS `novels`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `novels` (
  `novel_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `category` varchar(255) DEFAULT NULL,
  `img_url` varchar(255) DEFAULT NULL,
  `is_end` bit(1) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`novel_id`)
) ENGINE=InnoDB AUTO_INCREMENT=159 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `novels_paragraphs`
--

DROP TABLE IF EXISTS `novels_paragraphs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `novels_paragraphs` (
  `novel_novel_id` bigint NOT NULL,
  `paragraphs_paragraph_id` bigint NOT NULL,
  UNIQUE KEY `UKeh4p76htgwjmsitjeub5ajy18` (`paragraphs_paragraph_id`),
  KEY `FKfrml0wnqjrnftfwcoioelrvfi` (`novel_novel_id`),
  CONSTRAINT `FKfrml0wnqjrnftfwcoioelrvfi` FOREIGN KEY (`novel_novel_id`) REFERENCES `novels` (`novel_id`),
  CONSTRAINT `FKrpcbumwfh75vhlww2p49lq2su` FOREIGN KEY (`paragraphs_paragraph_id`) REFERENCES `paragraphs` (`paragraph_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `paragraph_comments`
--

DROP TABLE IF EXISTS `paragraph_comments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `paragraph_comments` (
  `paragraph_comment_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` varchar(255) DEFAULT NULL,
  `message` varchar(255) DEFAULT NULL,
  `paragraph_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`paragraph_comment_id`),
  KEY `FK4a34a9wokks00mrkfrcqvl0q1` (`paragraph_id`),
  KEY `FKndd289wtemhhxir54mjxhv0in` (`user_id`),
  CONSTRAINT `FK4a34a9wokks00mrkfrcqvl0q1` FOREIGN KEY (`paragraph_id`) REFERENCES `paragraphs` (`paragraph_id`),
  CONSTRAINT `FKndd289wtemhhxir54mjxhv0in` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=28 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `paragraph_like`
--

DROP TABLE IF EXISTS `paragraph_like`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `paragraph_like` (
  `paragraph_like_id` bigint NOT NULL AUTO_INCREMENT,
  `paragraph_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`paragraph_like_id`),
  KEY `FKs28iemjsgsd3r8ppwj13hlm0o` (`paragraph_id`),
  KEY `FK49ibwby5tuivqshg3igobg7yf` (`user_id`),
  CONSTRAINT `FK49ibwby5tuivqshg3igobg7yf` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `FKs28iemjsgsd3r8ppwj13hlm0o` FOREIGN KEY (`paragraph_id`) REFERENCES `paragraphs` (`paragraph_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `paragraphs`
--

DROP TABLE IF EXISTS `paragraphs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `paragraphs` (
  `paragraph_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `content` longtext,
  `is_adopted` bit(1) DEFAULT NULL,
  `is_closed` bit(1) DEFAULT NULL,
  `is_finalized` bit(1) DEFAULT NULL,
  `is_vote_end` bit(1) DEFAULT NULL,
  `novel_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`paragraph_id`),
  KEY `FKqhdj1n51ctsaqucwmc0g5yp4e` (`novel_id`),
  KEY `FK467yrwc4ap159lxpji952q412` (`user_id`),
  CONSTRAINT `FK467yrwc4ap159lxpji952q412` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `FKqhdj1n51ctsaqucwmc0g5yp4e` FOREIGN KEY (`novel_id`) REFERENCES `novels` (`novel_id`)
) ENGINE=InnoDB AUTO_INCREMENT=1841 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `phrases`
--

DROP TABLE IF EXISTS `phrases`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `phrases` (
  `phrase_id` bigint NOT NULL AUTO_INCREMENT,
  `phrase` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`phrase_id`)
) ENGINE=InnoDB AUTO_INCREMENT=60 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `sentences`
--

DROP TABLE IF EXISTS `sentences`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sentences` (
  `sentence_id` bigint NOT NULL AUTO_INCREMENT,
  `sentence` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`sentence_id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `short_essay_comments`
--

DROP TABLE IF EXISTS `short_essay_comments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `short_essay_comments` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `content` varchar(255) DEFAULT NULL,
  `short_essay_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK4cl1joh6q4kwka946fjpbithf` (`short_essay_id`),
  KEY `FKjonhqkon0ba02iay2h8o0tb3e` (`user_id`),
  CONSTRAINT `FK4cl1joh6q4kwka946fjpbithf` FOREIGN KEY (`short_essay_id`) REFERENCES `short_essays` (`short_essay_id`),
  CONSTRAINT `FKjonhqkon0ba02iay2h8o0tb3e` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=154 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `short_essay_keywords`
--

DROP TABLE IF EXISTS `short_essay_keywords`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `short_essay_keywords` (
  `short_essay_id` bigint NOT NULL,
  `keyword` varchar(255) DEFAULT NULL,
  KEY `FK523r5f8gjkjyjjye9hk2h15g9` (`short_essay_id`),
  CONSTRAINT `FK523r5f8gjkjyjjye9hk2h15g9` FOREIGN KEY (`short_essay_id`) REFERENCES `short_essays` (`short_essay_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `short_essay_likes`
--

DROP TABLE IF EXISTS `short_essay_likes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `short_essay_likes` (
  `short_essay_like_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `short_essay_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`short_essay_like_id`),
  KEY `FK7wfeatkunxj4xvxvddk53onv9` (`short_essay_id`),
  KEY `FKbmyivr3ass6dof3mha1mgw7wm` (`user_id`),
  CONSTRAINT `FK7wfeatkunxj4xvxvddk53onv9` FOREIGN KEY (`short_essay_id`) REFERENCES `short_essays` (`short_essay_id`),
  CONSTRAINT `FKbmyivr3ass6dof3mha1mgw7wm` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=358 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `short_essays`
--

DROP TABLE IF EXISTS `short_essays`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `short_essays` (
  `short_essay_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `content` varchar(255) DEFAULT NULL,
  `img_url` varchar(255) DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`short_essay_id`),
  KEY `FK3y8mmcmexja4wib6rbhd8j6qk` (`user_id`),
  CONSTRAINT `FK3y8mmcmexja4wib6rbhd8j6qk` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=58 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `user_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `account_role` enum('ADMIN','USER') DEFAULT NULL,
  `biography` varchar(255) DEFAULT NULL,
  `nickname` varchar(255) DEFAULT NULL,
  `oauth_id` varchar(255) DEFAULT NULL,
  `oauth_provider` varchar(255) DEFAULT NULL,
  `profile_img_url` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=950412 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `words`
--

DROP TABLE IF EXISTS `words`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `words` (
  `word_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_modified_at` datetime(6) DEFAULT NULL,
  `word` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`word_id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-02-21  8:54:30
