-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Feb 14, 2026 at 10:33 AM
-- Server version: 11.8.3-MariaDB-log
-- PHP Version: 7.2.34

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `u898662902_tourishq_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `activities`
--

CREATE TABLE `activities` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `price` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`price`)),
  `duration` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`duration`)),
  `rating` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`rating`)),
  `highlights` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`highlights`)),
  `inclusions` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`inclusions`)),
  `exclusions` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`exclusions`)),
  `logistics` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`logistics`)),
  `important_information` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`important_information`)),
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `blogs`
--

CREATE TABLE `blogs` (
  `id` int(11) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `title` varchar(255) NOT NULL,
  `subtitle` varchar(255) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `author` varchar(100) DEFAULT 'Tourishq Editorial',
  `publish_date` date DEFAULT NULL,
  `read_time` varchar(50) DEFAULT NULL,
  `hero_image` varchar(255) DEFAULT NULL,
  `intro_heading` varchar(255) DEFAULT NULL,
  `intro_text` text DEFAULT NULL,
  `chapters_json` longtext DEFAULT NULL,
  `guide_json` longtext DEFAULT NULL,
  `journal_text` longtext DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `blogs`
--

INSERT INTO `blogs` (`id`, `slug`, `title`, `subtitle`, `category`, `author`, `publish_date`, `read_time`, `hero_image`, `intro_heading`, `intro_text`, `chapters_json`, `guide_json`, `journal_text`, `created_at`) VALUES
(1, 'ladakh-bike-trip', 'Ladakh: The Road to The Sky', 'The Ultimate Bike Trip Guide', 'Road Trip', 'Tourishq Editorial', '2025-12-01', '8 Min Read', 'images/ladakhactive.jpg', 'Leaving the World Behind', 'The moment you cross Rohtang Pass, the greenery fades. The world turns into varying shades of brown, purple, and grey. This is the high desert. The Manali-Leh highway isn\'t just a road; it\'s a test of endurance. But every bump is rewarded with views that look like they belong on Mars.', '[{\"title\":\"The High Desert\",\"text\":\"The Manali-Leh highway isn\'t just a road; it\'s a test of endurance. But every bump is rewarded with views that look like they belong on Mars.\",\"local_image\":\"images\\/spitiactive.jpg\"},{\"title\":\"Pangong Tso\",\"text\":\"You\'ve seen the photos. You\'ve seen the movie scenes. But nothing prepares you for the first glimpse of that impossible blue. The lake changes color with the sun\\u2014from azure to turquoise to indigo.\",\"local_image\":\"images\\/ladakhactive.jpg\"}]', '{\"location\":\"Ladakh Region\",\"coords\":\"34.15\\u00b0 N, 77.57\\u00b0 E\",\"altitude\":\"11,500 ft\",\"season\":\"June - Sept\",\"secret\":\"Deepak Tal - A mirror lake before Baralacha La.\",\"tips\":[\"Drink water even if not thirsty (AMS).\",\"Carry extra fuel cans.\",\"Start early to beat melted streams.\"]}', '\n        <p><span class=\"journal-drop-cap\">T</span>here is a moment on the Manali-Leh highway, somewhere between the chaos of Rohtang and the stillness of Keylong, where the world shifts. The air loses its humidity, the sky turns a shade of blue that feels almost violent in its intensity, and the noise of civilization simply... vanishes.</p>\n        <p class=\"mt-6\">We started our journey at 4 AM. The Enfield engines thumping against the silent mountains sounded like heartbeats. The cold at that altitude isn\'t just temperature; it\'s a physical presence. It bites through gloves, through layers of thermal wear, finding the bone. But then, the sun hits the peaks.</p>\n        <div class=\"my-10 border-l-4 border-[#FFBC00] pl-6 py-2 italic text-gray-600 bg-gray-50 rounded-r-lg\">\"In Ladakh, you don\'t conquer the mountain. The mountain allows you to pass.\"</div>\n        <h3 class=\"text-2xl font-bold text-gray-900 mt-10 mb-4 font-montserrat\">The Ghost of Gata Loops</h3>\n        <p>Legend has it that the 21 hairpin bends of Gata Loops are haunted. Truck drivers leave water bottles at a specific shrine for a ghost who died of thirst decades ago. We stopped. The wind was the only sound. We left a bottle too—not out of fear, but out of respect for the unforgiving land.</p>\n        <p class=\"mt-6\">Arriving in Leh feels like landing on a different planet. The culture here is older than the borders that define it. The monasteries cling to cliffs like eagles\' nests, their prayer flags fluttering prayers into the wind.</p>\n    ', '2025-12-01 18:20:39');

-- --------------------------------------------------------

--
-- Table structure for table `company_profile`
--

CREATE TABLE `company_profile` (
  `id` int(11) NOT NULL,
  `company_name` varchar(255) DEFAULT 'Tourishq',
  `logo_url` varchar(255) DEFAULT '',
  `favicon_url` varchar(255) DEFAULT '',
  `primary_color` varchar(7) DEFAULT '#FCD34D',
  `secondary_color` varchar(7) DEFAULT '#1F2937',
  `text_color` varchar(7) DEFAULT '#1F2937',
  `background_color` varchar(7) DEFAULT '#F9F9F0',
  `font_family` varchar(100) DEFAULT 'Inter',
  `contact_email` varchar(255) DEFAULT '',
  `contact_phone` varchar(50) DEFAULT '',
  `contact_address` text DEFAULT '',
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `company_profile`
--

INSERT INTO `company_profile` (`id`, `company_name`, `logo_url`, `favicon_url`, `primary_color`, `secondary_color`, `text_color`, `background_color`, `font_family`, `contact_email`, `contact_phone`, `contact_address`, `updated_at`) VALUES
(1, 'Tourishq', 'images/img_6977b8cd7ff56_tourishq.svg', 'images/img_6977b8da98300_tourishq-icon.svg', '#36bfa4', '#000000', '#000000', '#ffffff', 'Montserrat', 'info@tourishq.com', '+917023873519', 'Jaipur Vaishali Nagar', '2026-01-27 11:19:14');

-- --------------------------------------------------------

--
-- Table structure for table `hotels`
--

CREATE TABLE `hotels` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `location` varchar(255) DEFAULT NULL,
  `rating` decimal(2,1) DEFAULT 0.0,
  `description` text DEFAULT NULL,
  `amenities` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`amenities`)),
  `images` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`images`)),
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `contact_email` varchar(255) DEFAULT NULL,
  `contact_phone` varchar(50) DEFAULT NULL,
  `website` varchar(255) DEFAULT NULL,
  `check_in_time` varchar(50) DEFAULT NULL,
  `check_out_time` varchar(50) DEFAULT NULL,
  `policies` text DEFAULT NULL,
  `location_url` varchar(500) DEFAULT NULL,
  `meals_available` varchar(255) DEFAULT NULL,
  `region_id` int(11) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `hotels`
--

INSERT INTO `hotels` (`id`, `name`, `location`, `rating`, `description`, `amenities`, `images`, `created_at`, `contact_email`, `contact_phone`, `website`, `check_in_time`, `check_out_time`, `policies`, `location_url`, `meals_available`, `region_id`, `address`, `city`, `state`, `country`) VALUES
(1, 'Om Ladakh', 'Ladakh', 5.0, 'Hotel In Leh', '[\"Wifi\",\"Car Parking\",\"Restaurant\",\"Bar\",\"Parking\",\"AC\",\"Room Service\",\"Beach Access\",\"Spa\",\"Gym\",\"Pool\"]', '[{\"src\":\"images\\/img_69778c8fefdd0_udayaditya-barua-LNPMEcPdBcs-unsplash.webp\",\"alt\":\"\",\"type\":\"main\"}]', '2026-01-26 15:24:36', 'info@omladakh.com', '123456789', 'omladakh.com', '11:00 AM', '11:00 AM', '100% Cancellation Applied.', '', 'Veg, Non-Veg, Halal, Jain, Vegan, Gluten-Free, Breakfast Only, Full Board', 22, '123 Street Road', 'Leh', 'Ladakh', 'India'),
(3, 'Fern Resort', ', Canada', 4.3, '', '[]', '[{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN06JOKWzRTYwqmubSTVRc2lyMUVeY1OhU_Mc0rp5RHcysii_ByKrFdaNxHGRC9HFnWbwicpSA0TvztwKBZkRd8lMnmGJcNVcM95iZIsvb7EdT50JcwDlXSP-mce0Vr4ER3ATJ0ezSekmq5f_1P5KHuVu4HFff3-l11cHMV9buMaOsuNNohFbZbROZP6a-hHAmQhOC0P-ZDoES1lWt7dWj-UQjrBH9eLBOk0Mljm0FlixiYDnE0e-sGmrVtifTD1BSwH87OUAZNaJbmUZy0n3QLdChMDLh1Zzp1Q6bVfQNQHcw&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=27832\",\"type\":\"main\",\"alt\":\"Fern Resort Photo 1\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN2OQrz8la6N-kw2mwutj8EkGkn0Cl9s855g2CHRyLPrAnCKrf-_5rgzdwohvNYgpeLlzOgUpQffTahC1ZXEOlbbkkkDjZfSoH7L2MbwpCFHovgN9mFkt_IvtTxnOYBbrAv8Dxk7Qzdg1FxLHBWQikxIlA0oQOTo8wDkcQGZLI1fq7QtCFr95v8mKfzmGZOZvuP6IFAz8PmuaVC8Nko-Bua6qbKIFpe6hf-jhtO2pmbn7djnTGK_TJXf1IwSOT9KbF_WBf1K5F6dBJfcG5cjv3GX2qmtgGftH9UsRL6yJ4FFvg&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=84026\",\"type\":\"gallery\",\"alt\":\"Fern Resort Photo 2\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN0sXT8mQDovCf7q3e9sSYeDJ0WeyZYi_ZQHfzDvkQ1XbB7s9HKe7utEWH-sa_exEFIeSp6FbMMu9J8JE7Dd97rgY0UMPZTeFsjB3og8rGO2rZdTC-HVuEAvUWRGvBcIb3YEiuqAYfRFytyzhNoMKEWhuQeqOAWVJ1vmIDLd1c0Sb9nHxp5u_0cRnTKCupeJeL8ZMZn7dykIiU02ovms_hYjMDTWDOubmcxDZYuyUIWgrM1qdBvrP8mB_AIxDG_-dD7ZUwM7Q-Jv2dNCAQOQckC_l_UJUHfe2GfPPzfGxP_S_oCuy-xbcKcX94jKvaJ_j9Y-7fX_6ZUzRHNfN4K3nPlEWKY21QWKio47XtHlaXEn3twHSnStq3p8g5ZqALxfQsxtxEh0MviOCkqpnm23yMWkfhO3fAr9SWnFj_C8nQzKhwZSaEOhi8MoVPw-iE8N&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=51251\",\"type\":\"gallery\",\"alt\":\"Fern Resort Photo 3\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN1oZ0CgMutgbvm9e4kKRWoZsSstztnTabBF9bFGrKnvEYOa0Q2XLQF4JI99HI1uUyHHzln7__oej4qAyzTC6_O18buq5fcuMB8i1IqzSm6yxL9F9lbC9WI1uKsUrfADlwOBvSdzrEv1Et72MgvKbKxCwuWIuEZGrr9x7XxSXS6JUrXmFAR-PQ6O0c28bNjmmjYV1fOrskAUuO0Lp0mn24ODO-2dckyr6oJv_sadmpZnARYbo-wd_RXse1_WdWVSgq6kdxFXK9pj6IAT-u8BpV8WtZH-LDP88dimililWh_74A&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=100092\",\"type\":\"gallery\",\"alt\":\"Fern Resort Photo 4\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN2IHGAPMf_RH08fgSdNXKhXkV43a9DEzfcR6o1_5G20DMw5ywZx4dXxuCP4kgfaAZIdWGtZau6jHx-g9Y-tsQrqBqFW0DDnkO26yw0DXUkhq8GkvtZYuxXAT3eS03fCNzFf8JkhiIXFLqryJzj8VSYawY8XSD4AXh7V7mRGmJAOPvmcAumfspRp9zw0YA1Jo9qd7Nn2OiQfcO5zZBUnQ2rQKMkJzBUfL_mubjjz3Fq1Ae5ME3EmDb1p6mYdrVg9Zy_45IBwpr-8JJanq1t2GL5GUL0KiOdLJ0t4awTatjXPGg&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=66360\",\"type\":\"gallery\",\"alt\":\"Fern Resort Photo 5\"}]', '2026-01-26 17:22:28', '', '+1 800-567-3376', 'https://fernresort.com/', '', '', '', 'https://maps.google.com/?cid=12314051587137522593', '', NULL, '4432 Fern Resort Road', '', 'Ontario', 'Canada'),
(4, 'Jaipur Inn', 'Jaipur, India', 4.3, '', '[\"WiFi\",\"Pool\",\"Spa\",\"Gym\",\"Restaurant\",\"Bar\",\"Parking\",\"AC\",\"Room Service\"]', '[{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN3H1CPepYxHrPuyUeA4lmaGqgTioofCKtIIzgxW-RaACjGjDztzpH2MNsOBBosj2_84-uaklnA_BT0MHJ5wE9CFBx9-jeLQQjD4PrO04Uoerf9JMjMrUsnhbBGlAsYxQSrx3AjbpxSDKYv7-DbTg2na4NqoO1bidLTTX6kk-YsJ6UlzfoZp3YcvhaW3zZ-nHfTMKUHVXrWaa2JlL7-IkHgpUODlcHr70q-ip3PqSnWoGBunOrLgqiznroLOfc_jW5LePJMadsMz_ctamd4rWm4M-u21K-MpJsUqDeZvcGtD7w&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=51713\",\"type\":\"main\",\"alt\":\"Jaipur Inn Photo 1\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN2jMNE1t2tRJtDfNt8_NKmwgMpl_kb9MLQ78wdAJOvQIktOwOk3thAzx_HztzNiJdTNRDTfFOTzYh4ZMhAhAFoxmK3P2m0rWa6--RzEkIWiLCCipYZ14kqef7iXyBxN7x3GFuch6_46mV84I9IQipgNhBbKwxZYB0bSBFRzYW8MYsmUZp9JbqLNMZaf7YuiMY8kY9DFCsfzjJYsCxlCjRAfWhUySC1_7hYIVvo_788Mn66gZPZdEW75K9rW9Cqd3y61DwkxiYGWAQgAttpPOBjh2QyJJXJ539gFe99c1UB66w&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=71525\",\"type\":\"gallery\",\"alt\":\"Jaipur Inn Photo 2\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN1rGprSwufjPnlXe9jepIMPuOJ2P2b_m6PttlCuLnPzYtHfnJBcIppGs5Ss5BLiwpFuhgbAAAXBtJGAWGctPngf-uBM1XaCmzgmTbRj6IsXyo6cASt_b38QT_d9zh-2ivKgysX1lwvIKAI2jJBf_F5D9HVN_EGFzg6TyvbZuD5eL6xN2x4esqILssXpyROd1O1MtsZJGWVTeT8jJmLB36HSo-iK_0IKe8qQeAG2KmFDx84G7Y2gY0MhMOzlPTuePEdnIZ9MIlfD0rHYDb2V7htmvJi7B0kRrEru6NOkmk7LJ_tgXeGyXokyGV7J7Ezniy9bzVcs4jt9Nez39T6Wqny2GGWPyHx74QrjVOqsoBSJWnze0cDU_s_DaoKWHG9GakrSYx6uQa_H8GwIa3r2JgnEZ5SQep5Sm-XuhRxBVGh2Nw&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=102661\",\"type\":\"gallery\",\"alt\":\"Jaipur Inn Photo 3\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN0uVTtW_2PyLvcNdkp4YX27FOQhh6XD-2kelO9EjRhKZsR30eRgGgPvSw1cFFus9CNRbwJAZBE2HgMtYlQ4BdjU18l8Nm4a9DQ6AU-7nmHrTdtUCOY13nOlZbqWMRuvGIvxJ31DLiYp5aSnrNQdY8mKp2lKE41et8GTHfg9ZY9eSv9pEo3WaVFV4wx2UhRdzz7ucsi3jsYfyhY3aUnScnggXfNn3mX_ITXQtWFYT8-TlOEVl12K3WSfhM-kbZURFmyjHpU22-Zde7bGgTzIdSM044VZwwRhZM30Teg2HTeKpg&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=58463\",\"type\":\"gallery\",\"alt\":\"Jaipur Inn Photo 4\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN1_3cjfMdjl2wKkVKfqrRMJJgn447atMlsk-2bheBd8T44FkWE9u6Y9Ni9gePbfPok8RgE4AChw5lehDEDsAw8AjzoKUx6nSOIFJPw8Id3mOGdBhnVtIYJtZsieSpPDiZCoOpSKdvlgf93l6rV2aRoQNLpLvUDDc9uedxJzf-WfPf8ZXfBSZRj6KpCLKu0fIVA1-3CuiNt9N90cHrzFj4f2qvlIClNgHFj6lCn7dj-2IdoaGCJRLB4B2E3Jzs1tNok13IuWf_pr3Wzepb5Y4WP2J1WcVIuO6Sc9fH2d86Ozjg&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=89968\",\"type\":\"gallery\",\"alt\":\"Jaipur Inn Photo 5\"}]', '2026-01-26 17:23:44', '', '', 'http://www.jaipurinn.com/', '', '', '', 'https://maps.google.com/?cid=10558755769205156492', '', 17, 'B-17 Shiv Marg', 'Jaipur', 'Rajasthan', 'India'),
(5, 'Hotel Boss', 'Singapore, Singapore', 3.9, '', '[]', '[{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN25XkmGvD-ETS_eFG73yvHdSaPrm_EZm-qMbTlbpYgg2RpKNLrQ8cPTNvxTKS52MqNYMNccAq01cGPSabjLwtjJimrucTuWM1pNqIeeCuvGX7VxO5GP7QB-OGG_moKbXwIANs5NKlvMd034NShZV_5E0TE17fz_pLOOzuifGONFcQlZzm9wNdgaGHJdjUmSKwtVhSAzbMRobH-hVBJtuIISG-J-_uIQ3_gck5S9IU7zJzYZUQBHHVqZJNkE-6C4dvuIskm9xvy4ZUH4serTl-TWg5G1Iz010l-8QpPj8ccW1w&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=65623\",\"type\":\"main\",\"alt\":\"Hotel Boss Photo 1\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN3gYxiFwgfBjqW3RyW7oDuxwBOA4S5tPpVXnUKClOwiJUr7RdqTsa_DTdK7yvGrgOksq-uMyuBA3Z8yf4OgQJQfTtD52TtPZVfUsAjkbl0yd7lWjE6v-DLMDdcUnap0PLSfPdBg5OOjH0eYmmV_F_JyhEIGxIXPLe8l8I_rZc5yRyLMFuoJ9JvtiqruU7VWYC1YYwblpgcZ3TJY7kS5uHkO-9qtuQ5rzpl_ZxDbIcU8e-AzFOJyOpU3CczjiBkWozftZJJq4ZcPJ_IvGM4cXRK-HrVHASD84pN8cHMYk-k1ZQ&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=45099\",\"type\":\"gallery\",\"alt\":\"Hotel Boss Photo 2\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN05cqxfOgh0-CEODnYVEDq6cJrQdJb1lNNi7BttjnwjLHfybTl6oyyeeAmmJDIOcJ4u1MeLFJ4TdE_mpIl8QWOX3E5W5xSkeoKtSxBPA7S1WJMBwYVtWoMv5VjN7Pveck1isJY6r9IuolQs2qfv7XXjN4LpHxFxiTwj198abBef6Kx1b65dAlNJDkweU2-uV6iR2adSvJimzKNwNAOR4_Lt6G8TpFVUzwd_EBdKGx9eCuDC0OdyqwghlR6aS_VLpbHtszOtGNLyGEuEuJ3M_764m6CSMd3okCcjoow6jVOzsrO9BHhOOYX7ZX7uS1Zi_5rV6ddMCwNBbxc48jTQ_WsbaMcJeyaf5RbvyCBettdDMXXSokbsZt79ar9Ww0z246CEAMoTDXz362MRt_npo1_OeHFdvmhtq6t9F0AWLC8&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=54387\",\"type\":\"gallery\",\"alt\":\"Hotel Boss Photo 3\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN37Yp7R27fmkpxYYFg4t2-6nlKxZMz5G5c-PfWYpUpivtr0DWBcVzZQ6eqSxlAtFYIIWFriW_JM8rqqkcwFLHIQmYzX61OGEgylNyTC9Hggewyxiz3m35u6n-8a6zc2wcwEkK2_bxFtTxg0n7lVxQ3Is9SRNgEP3eC0IZ_mANTfXl-84fSvJ-2cEYVts7w0D9eHYiKVLSdlqtyLbuuGEWmYKBFf8YjD-IyBKE6WdnXramyoYnGhGNKOwqod49kiZ7Hm-YdW0faqZlWC_CTUFz4U1tHvtYa0usoefBXefp4efw&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=85665\",\"type\":\"gallery\",\"alt\":\"Hotel Boss Photo 4\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN2ryTIEsXb3GSN9CWZldvQlk6fhDVyD8snOaC_lcDp6tpE7voy6wO8aRle5xPD11Ww2m4wqT7JWHvu0njsA2unF6yL0d0-GVpZE1xDAJq_BpxzYLo-11X2gceAZioQ0vmmmBetGqir8MybheYfGK02H_YtpbcvHXMyUcoESr7jqL7XpPgutWr_abmXsTtVQTyUMhtXrkcfjvsEYTnKL8-IIA6I1ftgx8pV6E8uzzE3zrCAcz_A-L30ONH55LZcDXdo4jhd5XvJni0k0AeO7wXY9WFR90JJcLwpY8GAr4oOV-A&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=72620\",\"type\":\"gallery\",\"alt\":\"Hotel Boss Photo 5\"}]', '2026-01-26 17:39:21', '', '+65 6809 0000', 'https://www.wwhotels.com/hotel-boss/?utm_source=google&utm_medium=organic&utm_campaign=hotelboss&utm_term=gbp', '', '', '', 'https://maps.google.com/?cid=16640890853510031489', '', NULL, '500 Jalan Sultan', 'Singapore', '', 'Singapore'),
(6, 'Rambagh Palace, Jaipur', 'Jaipur, India', 4.7, '', '[\"WiFi\",\"Pool\",\"Spa\",\"Gym\",\"Restaurant\",\"Bar\",\"Parking\",\"AC\",\"Room Service\"]', '[{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN3H7oUpLp6gwDmUKoAX3vmkpInxiWiFL0gPNKlasJ_wTQM26qlt9L4r9BINewMuyHNepgTZiJstKzWrZU8MIY8mJhsmx_HMJ3Vv_O1lNVVIq_4gi1kL6Lfc37XeVgIGaSRfinXCnp-rKiDppIiVGbzpPuDOQbD_U8hNgxDpBjAMFYo3SM6CEk7rJPV8Q1GNzdTv3jJqWXoTdBTu1lkpDn4zSpTHXPlylVvCK-XaJL0F2NyX1j9Ckyq3Bg_JmSVxAWVwhd6qpDKcKYHPRvN7LpAAkC2OuGqgvn10_zvqhkydcw&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels%2Fedit_hotel.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=63747\",\"type\":\"main\",\"alt\":\"\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN3GVt3oo_Q56RivLnNxi8vN8U_ZmRMqYKCli4ELxJtP9WKn_obirJE4CBXXLCzempVlgv9OFi19eFMic-inxiCoug8XUtGlg4eK_xDSyzwn9eqFYaLhPtuBGm9jCol78eDXwDISVyaZ-5V_jKoVR5JYcNN6Q6xiwt15aNER2-Deu64hfl6XSzFGG7ZC8NNcGrB7RDks0sKg5BwnZm0CNUXro0fT5LMx6qOVhVokgRwKzSIO8einxdYbiK6AUyVng2NDjw2wJ5TQwac_B8BIo3E2tdQ1dc8X2t9X5G3N6rzc2fPL5NwvBL2H4pylq7Rg_RVL9hIBiYWhyoIsWa1UT_WppRzcvjbjnjOa85631Fwz6p4B--XnxduMVnK421pBbrRilUoSybq_piqiqrOXH-MLgyLXamSCOUXNME1OpGoIoSge&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels%2Fedit_hotel.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=75041\",\"type\":\"gallery\",\"alt\":\"\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN2HARvChuVG1UUtaAIXxVJyC-S3ce3gj3Q59ScLZ8Q7KIZS-Lps26tRW3oOQilDV9OX_6CrETrWCRKoFupOkjzjhcxfuSLPw01MhLrJUfa1NY3R2stN3z-KSKoFbgAjQFRhZ8qrxRNRwOJFNhed58NvP4WF__lpfcflnpzxSHPqR1l6UpnP8wyhrILnAmgilDRwKN2mo2qsCjw-SvSr1Fkd8C7CJhz3d8ojcCa8FT97oarD_shTIYidae_PFBkqTvc_5hiyIByPzVetRbHQl2H7gMmf6MSUKxGnTcNO-GqIzOm3Cel5u_yFciQbOs_ox3uZwiXAlBWbEn8z1knIGfjJG_CweXen8sm1n4Wk_-vVl7LIJ9tqfc6MeHVWNnRzLmVv6Jf6JHZL1NI6dw1zTtVVp_UBE-luMLkJJAOaS7urOqWK&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels%2Fedit_hotel.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=5320\",\"type\":\"gallery\",\"alt\":\"\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN0pYoi0-ZItH9B4exbt33Ib52nrEdTzbSFvmO-uy5sUjV3p937LpahSK5tERn9_ebJgAshv_arx0AG7TPOuuKC_nwKaVBjzYvccQfImY5nmk_Y_ekEh-AFiq28xfmqq_xe0wo9kY7nStQvNAMNQf_wOybbsdOiF4sXhu0pT2-eXJj0BWrIodP2-k8HDuOWnE7F5b0gBdh1g25nZ542OO1ENUSqbBDc7wO-vVqB88WOcKoIUc83m1BBMA7VRJahh8CMf_SAwr8hc7HvX5tvDmW_jQi-2dxRbC0_rGZ1TenXkVg&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels%2Fedit_hotel.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=115919\",\"type\":\"gallery\",\"alt\":\"\"},{\"src\":\"https:\\/\\/maps.googleapis.com\\/maps\\/api\\/place\\/js\\/PhotoService.GetPhoto?1sAcnlKN1IsiJW6jt5FlHy7GttalnlgH4LxA-zYbkVeBO1h6gNETm49UiY2l0XYLVw5Z7hes-9DbAv7VuAbDGVC-tGQru5_KLY_r5oQbomvOis9_mqUQn5AlF1sXWjrx1l7Q_qkKCmQmV2r8vVMg49Z4gd8b9-1tpcxKOH6wGgTn9GedQZ9UHT_ofny0H5zo-tmr1Bmxt3TpnSYGyDzXOM_PejgFVa-Q66LwitOpLfzLObeGddkhKqNYCOp_QgI0ttspxSdLrA2xmNkoQzbbktYvR1DnIfDI6OgwIRfotxNC8P3B-WDQ&3u800&4u600&5m1&2e1&callback=none&r_url=https%3A%2F%2Ftourishq.com%2Fadmin%2Fhotels%2Fedit_hotel.php&key=AIzaSyB8QMs82n8hFhmFyXsRyu59q6A0iDVcu30&token=16480\",\"type\":\"gallery\",\"alt\":\"\"}]', '2026-01-27 11:26:58', '', '+91 141 667 1234', 'https://www.tajhotels.com/en-in/hotels/rambagh-palace-jaipur?utm_source=Google&utm_campaign=Taj-Rambagh-Palace-Jaipur&utm_medium=Local', '', '', '', 'https://maps.google.com/?cid=1053542568572192540', '', 17, 'Bhawani Singh Road', 'Jaipur', 'Rajasthan', 'India');

-- --------------------------------------------------------

--
-- Table structure for table `hotel_rooms`
--

CREATE TABLE `hotel_rooms` (
  `id` int(11) NOT NULL,
  `hotel_id` int(11) NOT NULL,
  `room_type` varchar(255) NOT NULL,
  `price` decimal(10,2) DEFAULT 0.00,
  `description` text DEFAULT NULL,
  `amenities` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`amenities`)),
  `images` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`images`)),
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `view` varchar(100) DEFAULT NULL,
  `size` varchar(50) DEFAULT NULL,
  `beds` varchar(100) DEFAULT NULL,
  `bathrooms` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `hotel_rooms`
--

INSERT INTO `hotel_rooms` (`id`, `hotel_id`, `room_type`, `price`, `description`, `amenities`, `images`, `created_at`, `view`, `size`, `beds`, `bathrooms`) VALUES
(1, 1, 'Deluxe Room', 5000.00, 'Mountain View', '[\"AC\",\"TV\",\"Heater\",\"FrontDesk\",\"Wifi\"]', '[{\"src\":\"images\\/img_69778988ba3d2_21.webp\",\"alt\":\"\",\"type\":\"gallery\"},{\"src\":\"images\\/img_697789974d94d_luckey-rajaora-h9ExyJFrMcU-unsplash.webp\",\"alt\":\"\",\"type\":\"gallery\"}]', '2026-01-26 15:34:49', 'Mountain View', '350', '1 King', '1');

-- --------------------------------------------------------

--
-- Table structure for table `leads`
--

CREATE TABLE `leads` (
  `id` int(11) NOT NULL,
  `enquiry_id` varchar(50) DEFAULT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `region_id` int(11) DEFAULT NULL,
  `duration` int(11) DEFAULT 0,
  `num_adults` int(11) DEFAULT 1,
  `num_children` int(11) DEFAULT 0,
  `meal_preference` varchar(50) DEFAULT NULL,
  `product_url` text DEFAULT NULL,
  `enquiry_campaign` varchar(100) DEFAULT NULL,
  `package_id` int(11) DEFAULT NULL,
  `task` varchar(100) DEFAULT NULL,
  `expected_close_date` date DEFAULT NULL,
  `expected_profit` decimal(10,2) DEFAULT 0.00,
  `customer_type` varchar(50) DEFAULT NULL,
  `stage` varchar(50) DEFAULT 'New',
  `status` varchar(50) DEFAULT 'Open',
  `lost_reason` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

--
-- Dumping data for table `leads`
--

INSERT INTO `leads` (`id`, `enquiry_id`, `first_name`, `last_name`, `region_id`, `duration`, `num_adults`, `num_children`, `meal_preference`, `product_url`, `enquiry_campaign`, `package_id`, `task`, `expected_close_date`, `expected_profit`, `customer_type`, `stage`, `status`, `lost_reason`, `created_at`, `updated_at`) VALUES
(1, 'ENQ-6962', 'Tushar', 'Agarwal', 24, 7, 2, 1, 'Veg', '', 'Referral', 9, 'Call', '2026-02-01', 150000.00, 'Window Shopper', 'New', 'Open', '', '2026-01-26 17:44:27', '2026-01-27 11:17:33');

-- --------------------------------------------------------

--
-- Table structure for table `packages`
--

CREATE TABLE `packages` (
  `id` int(11) NOT NULL,
  `section_id` int(11) DEFAULT NULL,
  `product_code` varchar(50) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `duration` varchar(100) DEFAULT NULL,
  `price` varchar(50) DEFAULT NULL,
  `currency` varchar(10) DEFAULT 'INR',
  `price_per` varchar(50) DEFAULT 'person',
  `price_disclaimer` varchar(255) DEFAULT NULL,
  `tag` varchar(50) DEFAULT NULL,
  `offer_tag` varchar(50) DEFAULT NULL,
  `description_short` text DEFAULT NULL,
  `description_full` text DEFAULT NULL,
  `locations_route` varchar(255) DEFAULT NULL,
  `best_season` varchar(100) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `meta_keywords` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `packages`
--

INSERT INTO `packages` (`id`, `section_id`, `product_code`, `title`, `location`, `duration`, `price`, `currency`, `price_per`, `price_disclaimer`, `tag`, `offer_tag`, `description_short`, `description_full`, `locations_route`, `best_season`, `meta_description`, `meta_keywords`) VALUES
(3, NULL, 'TPD-RAJ-002', 'Rajasthan Heritage Vacation: Jaipur, Jodhpur & Jaisalmer', 'Jaipur, Jodhpur, Jaisalmer', '7 Days / 6 Nights', '₹7,500', 'INR', 'person', NULL, '', '', 'Experience the royal heritage of Rajasthan across Jaipur, Jodhpur, and Jaisalmer with curated stays, activities, and sightseeing.', 'Embark on a 7-day journey through Rajasthan’s most iconic cities—Jaipur, Jodhpur, and Jaisalmer. Discover majestic forts, vibrant bazaars, desert adventures, and local culture. Enjoy comfortable stays, seamless transfers, delicious meals, and handpicked activities for a memorable vacation.', '', '', 'Explore Rajasthan’s royal cities—Jaipur, Jodhpur, and Jaisalmer—on a 7-day vacation with hotels, transfers, sightseeing, meals, and activities included.', 'Rajasthan, Jaipur, Jodhpur, Jaisalmer, vacation, forts, desert, sightseeing, activities'),
(4, 12, 'tpdraj7qoki', 'Rajasthan Royal Odyssey', 'Rajasthan', '7 Days / 6 Nights', '₹7,500', 'INR', 'person', NULL, '', '', 'A 7-day journey through the heart of Rajasthan, exploring the vibrant cities of Jaipur, Jodhpur, and Jaisalmer.', 'Embark on a week-long adventure across Rajasthan\'s most iconic cities. From the pink city of Jaipur to the blue city of Jodhpur and the golden city of Jaisalmer, this tour is a kaleidoscope of culture, history, and desert landscapes.', 'Jaipur > Jodhpur > Jaisalmer', 'October - March', 'Book a 7-day tour of Rajasthan covering Jaipur, Jodhpur, and Jaisalmer. Explore majestic forts, vibrant markets, and the Thar Desert.', 'Rajasthan tour, 7-day Rajasthan itinerary, Jaipur Jodhpur Jaisalmer tour'),
(5, 12, 'tpdraj22emy', 'Enchanting Jaisalmer Getaway', 'Jaisalmer', '2 Days / 1 Night', '₹3,500', 'INR', 'person', NULL, '', '', 'A quick escape to the Golden City of Jaisalmer, featuring forts and desert adventures.', 'Embark on a memorable 2-day vacation to Jaisalmer. Discover the living fort, marvel at intricate havelis, and experience the thrill of a desert safari on the mesmerizing Sam Sand Dunes.', 'Jaisalmer > Sam Sand Dunes > Jaisalmer', 'October - March', 'Book a 2-day Jaisalmer tour package. Explore the best of the Golden City, including a desert safari experience.', 'Jaisalmer tour, 2-day Rajasthan trip, Jaisalmer vacation package'),
(6, 17, 'tpdkas78c0g', 'Romantic Kashmir Honeymoon', 'Kashmir', '7 Days / 6 Nights', '₹25,000', 'INR', 'person', NULL, '', '', 'A romantic 7-day honeymoon getaway to the paradise on Earth, Kashmir.', 'Create unforgettable memories with your beloved on this 7-day honeymoon tour of Kashmir. Experience the charm of Srinagar\'s Dal Lake, the golden meadows of Sonmarg, and the snow-capped peaks of Gulmarg. This package is specially curated for a romantic and hassle-free experience.', 'Srinagar > Sonmarg > Gulmarg > Srinagar', 'March - October', 'Book a 7-day romantic Kashmir honeymoon package. Explore Srinagar, Sonmarg, and Gulmarg with your partner.', 'Kashmir honeymoon package, 7-day Kashmir tour, Srinagar Sonmarg Gulmarg trip, Kashmir for couples'),
(7, 17, 'tpdkas5lbbm', 'Kashmir Adventure Getaway', 'Kashmir', '5 Days / 4 Nights', '₹20,000', 'INR', 'person', NULL, '', '', 'A thrilling 5-day adventure in the heart of Kashmir, exploring the beautiful landscapes of Srinagar and Gulmarg.', 'Embark on an unforgettable journey to the \'Paradise on Earth\'. This 5-day tour is a perfect blend of adventure and leisure, taking you through the serene Dal Lake in Srinagar and the adventurous slopes of Gulmarg. Experience the thrill of a Gondola ride, the charm of a Shikara ride, and the beauty of Mughal gardens.', 'Srinagar > Gulmarg > Srinagar', 'March - October', 'Book a 5-day adventure tour to Kashmir. Explore the best of Srinagar and Gulmarg with our exclusive package.', 'Kashmir tour, 5-day Kashmir trip, Srinagar Gulmarg tour package, Kashmir adventure travel'),
(8, 18, 'tpdhim7rhpv', 'Scenic Himachal Escape: Dalhousie & Dharamshala', 'Himachal Pradesh', '7 Days / 6 Nights', '₹27,000', 'INR', 'person', NULL, '', '', 'A refreshing 7-day journey through the serene landscapes of Dharamshala and the colonial charm of Dalhousie.', 'Embark on a week-long vacation exploring the spiritual heart of Tibetan culture in Dharamshala and Mcleodganj, and the picturesque, pine-clad valleys of Dalhousie and Khajjiar. This trip offers a perfect blend of nature, spirituality, and relaxation.', 'Delhi > Dharamshala > Mcleodganj > Dharamkot > Dalhousie > Khajjiar > Delhi', 'March - June & September - December', 'Book a 7-day Himachal tour package. Explore Dharamshala, Mcleodganj, Dalhousie, and Khajjiar. Inclusions: Hotels, Meals, Transfers, Sightseeing.', 'Himachal tour, Dharamshala Dalhousie trip, 7-day Himachal package'),
(9, 24, 'tpdbal7kwsk', 'Magnificent Bali Vacation', 'Bali', '7 Days / 6 Nights', '₹35,823', 'INR', 'person', NULL, '', '', 'A 7-day immersive journey through the best of Bali, from serene temples to volcanic landscapes.', 'Embark on an unforgettable 7-day vacation to the Island of the Gods. This itinerary is crafted to offer a perfect blend of adventure, culture, and relaxation. Explore the vibrant areas of Kuta and Seminyak, enjoy water sports in Benoa, witness the majestic Uluwatu Temple, discover the stunning beauty of Nusa Penida, see the active Kintamani volcano, experience the cultural heart of Ubud, and visit the iconic Ulun Danu Beratan Temple in Bedugul.', 'Kuta > Seminyak > Benoa > Uluwatu > Nusa Penida > Kintamani > Ubud > Bedugul', 'April - October', 'Book a 7-day Bali tour package. Explore the best of the island, including Kuta, Seminyak, Ubud, and a Nusa Penida tour.', 'Bali tour, 7-day Bali trip, Bali vacation package, Kuta, Seminyak, Ubud, Kintamani'),
(10, 12, 'tpdraj4vttu', 'Jawai & Udaipur Expedition', 'Jawai, Udaipur', '4 Days / 3 Nights', '₹19,500', 'INR', 'person', NULL, '', '', 'A thrilling vacation exploring the wild landscapes of Jawai and the royal city of Udaipur.', 'Embark on an exclusive 4-day journey starting from Jaipur. Experience the excitement of leopard safaris in Jawai\'s unique terrain and immerse yourself in the regal charm and beauty of Udaipur, the City of Lakes.', 'Jaipur > Jawai > Udaipur > Jaipur', 'October - March', 'Book a 4-day Jawai and Udaipur tour package from Jaipur. Enjoy leopard safaris in Jawai and explore the royal sights of Udaipur.', 'Jawai Udaipur tour, 4-day Rajasthan trip, Jawai leopard safari, Udaipur vacation package'),
(11, 33, 'tpddub7enoj', 'Ultimate Dubai & Abu Dhabi Adventure', 'Dubai', '7 Days / 6 Nights', '₹55,000', 'INR', 'person', NULL, '', '', 'A thrilling 7-day adventure across the futuristic landscapes of Dubai and Abu Dhabi.', 'Experience the ultimate adrenaline rush with this 7-day tour of Dubai and Abu Dhabi. From desert safaris and dune bashing in Dubai to the world\'s fastest roller coaster at Ferrari World in Abu Dhabi, this package is designed for the adventure seeker.', 'Dubai > Abu Dhabi > Dubai', 'November - April', 'Book a 7-day adventure tour of Dubai and Abu Dhabi. Includes desert safari, theme parks, and sightseeing. Price starts at ₹55,000.', 'Dubai adventure tour, Abu Dhabi trip, 7-day UAE package, Dubai travel');

-- --------------------------------------------------------

--
-- Table structure for table `package_faq`
--

CREATE TABLE `package_faq` (
  `id` int(11) NOT NULL,
  `package_id` int(11) DEFAULT NULL,
  `question` varchar(255) DEFAULT NULL,
  `answer` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `package_faq`
--

INSERT INTO `package_faq` (`id`, `package_id`, `question`, `answer`) VALUES
(26, 3, 'Are all meals included?', 'Meals are included as per the itinerary and selected meal plan.'),
(27, 3, 'Is the camel safari safe for children?', 'Yes, camel safaris are conducted by experienced handlers and are safe for families.'),
(28, 3, 'Are monument entry tickets included?', 'Entry tickets are not included unless specified in the itinerary.'),
(65, 5, 'Is the camel safari safe for children?', 'Yes, the camel safari is generally safe for children, and they are accompanied by experienced handlers. However, parental discretion is advised.'),
(68, 4, 'What is the best time to visit Rajasthan?', 'The best time to visit Rajasthan is during the winter months, from October to March, when the weather is pleasant for sightseeing.'),
(69, 6, 'Is Kashmir safe for honeymoon couples?', 'Yes, Kashmir is a popular and safe destination for honeymooners. The locals are warm and welcoming. However, it is always advisable to check the current situation before traveling.'),
(70, 7, 'Is the Gondola ride safe?', 'Yes, the Gulmarg Gondola is one of the highest and safest cable cars in the world, offering breathtaking views of the Himalayas.'),
(74, 8, 'What is the best time to visit Dharamshala and Dalhousie?', 'The best time to visit is during the spring and summer months (March to June) for pleasant weather, and from September to December for clear views post-monsoon.'),
(75, 9, 'What is the best time to visit Bali?', 'The best time to visit Bali is during the dry season, which runs from April to October. This period offers sunny days and ideal conditions for outdoor activities.'),
(76, 10, 'What is the best time to spot leopards in Jawai?', 'Leopards in Jawai can be spotted throughout the year, but the best sightings are generally during the early morning and evening hours when they are most active.'),
(77, 11, 'Are the adventure activities like dune bashing and roller coasters safe?', 'Yes, all adventure activities are operated by certified professionals with high safety standards. However, they may not be suitable for pregnant women, people with back problems, or young children. Please check restrictions beforehand.');

-- --------------------------------------------------------

--
-- Table structure for table `package_highlights`
--

CREATE TABLE `package_highlights` (
  `id` int(11) NOT NULL,
  `package_id` int(11) DEFAULT NULL,
  `highlight` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `package_highlights`
--

INSERT INTO `package_highlights` (`id`, `package_id`, `highlight`) VALUES
(27, 3, 'Amber Fort & City Palace tour in Jaipur'),
(28, 3, 'Blue City walk & Mehrangarh Fort in Jodhpur'),
(29, 3, 'Camel safari & desert camping in Jaisalmer'),
(30, 3, 'Cultural folk show'),
(31, 3, 'Local Rajasthani cuisine experience'),
(115, 5, 'Jaisalmer Fort'),
(116, 5, 'Patwon Ki Haveli'),
(117, 5, 'Gadisar Lake'),
(118, 5, 'Desert Camel Safari'),
(129, 4, 'Amber Fort, Jaipur'),
(130, 4, 'Hawa Mahal, Jaipur'),
(131, 4, 'Mehrangarh Fort, Jodhpur'),
(132, 4, 'Jaswant Thada, Jodhpur'),
(133, 4, 'Jaisalmer Fort'),
(134, 4, 'Sam Sand Dunes'),
(135, 6, 'Shikara ride on Dal Lake'),
(136, 6, 'Mughal Gardens in Srinagar'),
(137, 6, 'Gondola ride in Gulmarg'),
(138, 6, 'Thajiwas Glacier in Sonmarg'),
(139, 7, 'Shikara Ride on Dal Lake'),
(140, 7, 'Gondola Ride in Gulmarg'),
(141, 7, 'Mughal Gardens Visit'),
(142, 7, 'Adventure activities in Gulmarg'),
(159, 8, 'Dalai Lama Temple Complex'),
(160, 8, 'Bhagsu Nag Temple & Waterfall'),
(161, 8, 'St. John in the Wilderness Church'),
(162, 8, 'Khajjiar - Mini Switzerland of India'),
(163, 8, 'Dainkund Peak'),
(164, 8, 'Tibetan Market Shopping'),
(165, 9, 'Uluwatu Temple'),
(166, 9, 'Nusa Penida Tour (Kelingking Beach, Angel\'s Billabong, Broken Beach)'),
(167, 9, 'Kintamani Volcano'),
(168, 9, 'Ubud Art Village'),
(169, 9, 'Bali Swing'),
(170, 9, 'Ulun Danu Beratan Temple'),
(171, 9, 'Tanah Lot'),
(172, 9, 'Taman Safari Bali'),
(173, 10, 'Jawai Leopard Safari'),
(174, 10, 'Udaipur City Palace'),
(175, 10, 'Lake Pichola Boat Ride'),
(176, 10, 'Saheliyon Ki Bari'),
(177, 11, 'Dubai Desert Safari with Dune Bashing'),
(178, 11, 'Visit Burj Khalifa'),
(179, 11, 'Ferrari World Abu Dhabi'),
(180, 11, 'Yas Waterworld'),
(181, 11, 'Skydiving (Optional)'),
(182, 11, 'Sheikh Zayed Grand Mosque');

-- --------------------------------------------------------

--
-- Table structure for table `package_images`
--

CREATE TABLE `package_images` (
  `id` int(11) NOT NULL,
  `package_id` int(11) DEFAULT NULL,
  `src` varchar(255) DEFAULT NULL,
  `alt` varchar(255) DEFAULT NULL,
  `type` enum('main','gallery') DEFAULT 'gallery'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `package_images`
--

INSERT INTO `package_images` (`id`, `package_id`, `src`, `alt`, `type`) VALUES
(49, 3, 'images/pkg_692c358e3fa3b.jpg', 'Rajasthan Heritage Vacation: Jaipur, Jodhpur & Jaisalmer', 'main'),
(50, 3, 'images/pkg_692c358e72c56.jpg', 'Rajasthan Heritage Vacation: Jaipur, Jodhpur & Jaisalmer', 'gallery'),
(51, 3, 'images/pkg_692c358e86d06.jpg', 'Rajasthan Heritage Vacation: Jaipur, Jodhpur & Jaisalmer', 'gallery'),
(52, 3, 'images/pkg_692c358e988da.jpg', 'Rajasthan Heritage Vacation: Jaipur, Jodhpur & Jaisalmer', 'gallery'),
(53, 3, 'images/pkg_692c358eab9b2.jpg', 'Rajasthan Heritage Vacation: Jaipur, Jodhpur & Jaisalmer', 'gallery'),
(144, 5, 'images/pkg_692d95d38e716.jpg', 'Enchanting Jaisalmer Getaway', 'main'),
(145, 5, 'images/pkg_692d95d43dbd7.jpg', 'Enchanting Jaisalmer Getaway', 'gallery'),
(146, 5, 'images/pkg_692d95d4e524a.jpg', 'Enchanting Jaisalmer Getaway', 'gallery'),
(147, 5, 'images/pkg_692d95d596618.jpg', 'Enchanting Jaisalmer Getaway', 'gallery'),
(158, 4, 'images/pkg_692dc1492073a.jpg', 'Rajasthan Royal Odyssey', 'main'),
(159, 4, 'images/pkg_692dc14a747a5.jpg', 'Rajasthan Royal Odyssey', 'gallery'),
(160, 4, 'images/pkg_692dc14bb25bd.jpg', 'Rajasthan Royal Odyssey', 'gallery'),
(161, 4, 'images/pkg_692dc14d35489.jpg', 'Rajasthan Royal Odyssey', 'gallery'),
(162, 4, 'images/pkg_692dc14e5cf1a.jpg', 'Rajasthan Royal Odyssey', 'gallery'),
(163, 6, 'images/pkg_692ef13322560.jpg', 'Romantic Kashmir Honeymoon', 'main'),
(164, 6, 'images/pkg_692ef134526fc.jpg', 'Romantic Kashmir Honeymoon', 'gallery'),
(165, 7, 'images/pkg_692ef25288227.jpg', 'Kashmir Adventure Getaway', 'main'),
(166, 7, 'images/pkg_692ef2544d8d2.jpg', 'Kashmir Adventure Getaway', 'gallery'),
(176, 8, 'images/pkg_6931849aae6ef.jpg', 'Scenic Himachal Escape: Dalhousie & Dharamshala', 'main'),
(177, 8, 'images/pkg_6931849b7ab7d.jpg', 'Scenic Himachal Escape: Dalhousie & Dharamshala', 'gallery'),
(178, 8, 'images/pkg_6931849cc2c99.jpg', 'Scenic Himachal Escape: Dalhousie & Dharamshala', 'gallery'),
(179, 9, 'images/pkg_693dc7493ce39.jpg', 'Magnificent Bali Vacation', 'main'),
(180, 9, 'images/pkg_693dc74a18982.jpg', 'Magnificent Bali Vacation', 'gallery'),
(181, 9, 'images/pkg_693dc74b15c4a.jpg', 'Magnificent Bali Vacation', 'gallery'),
(182, 9, 'images/pkg_693dc74c45f90.jpg', 'Magnificent Bali Vacation', 'gallery'),
(183, 9, 'images/pkg_693dc74d4dd35.jpg', 'Magnificent Bali Vacation', 'gallery'),
(184, 10, 'images/pkg_6950db9033bcc.jpg', 'Jawai & Udaipur Expedition', 'main'),
(185, 10, 'images/pkg_6950db91371d2.jpg', 'Jawai & Udaipur Expedition', 'gallery'),
(186, 10, 'images/pkg_6950db9277957.jpg', 'Jawai & Udaipur Expedition', 'gallery'),
(187, 10, 'images/pkg_6950db934bdc3.jpg', 'Jawai & Udaipur Expedition', 'gallery'),
(188, 10, 'images/pkg_6950db94a842e.jpg', 'Jawai & Udaipur Expedition', 'gallery'),
(189, 11, 'images/pkg_695a67eb890af.jpg', 'Ultimate Dubai & Abu Dhabi Adventure', 'main'),
(190, 11, 'images/pkg_695a67eca93ef.jpg', 'Ultimate Dubai & Abu Dhabi Adventure', 'gallery'),
(191, 11, 'images/pkg_695a67eda889b.jpg', 'Ultimate Dubai & Abu Dhabi Adventure', 'gallery'),
(192, 11, 'images/pkg_695a67ef1ba40.jpg', 'Ultimate Dubai & Abu Dhabi Adventure', 'gallery');

-- --------------------------------------------------------

--
-- Table structure for table `package_inclusions`
--

CREATE TABLE `package_inclusions` (
  `id` int(11) NOT NULL,
  `package_id` int(11) DEFAULT NULL,
  `type` enum('summary','inclusion','exclusion') DEFAULT NULL,
  `icon` varchar(50) DEFAULT NULL,
  `text` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `package_inclusions`
--

INSERT INTO `package_inclusions` (`id`, `package_id`, `type`, `icon`, `text`) VALUES
(147, 3, 'inclusion', 'fa-check', 'Stay'),
(148, 3, 'inclusion', 'fa-check', 'Hotels Stay in hygienic and sanitised rooms'),
(149, 3, 'inclusion', 'fa-check', 'Jaipur x 2 Nights'),
(150, 3, 'inclusion', 'fa-check', 'Jodhpur x 2 Nights'),
(151, 3, 'inclusion', 'fa-check', 'Jaisalmer x 1 Night (Hotel) + 1 Night (Desert Camp)'),
(152, 3, 'inclusion', 'fa-check', 'Transfers'),
(153, 3, 'inclusion', 'fa-check', 'Private/Group transfers for sightseeing'),
(154, 3, 'inclusion', 'fa-check', 'Pick Up and Drop from the Airport/ Railway Station'),
(155, 3, 'inclusion', 'fa-check', 'Highly-experienced driver cum guide'),
(156, 3, 'inclusion', 'fa-check', 'All toll tax, parking, fuel and driver allowance'),
(157, 3, 'inclusion', 'fa-check', 'Meals'),
(158, 3, 'inclusion', 'fa-check', 'Meals as per itinerary & selected meal plan at the time of hotel bookings'),
(159, 3, 'inclusion', 'fa-check', 'Activities'),
(160, 3, 'inclusion', 'fa-check', 'Pre-booked activities included:'),
(161, 3, 'inclusion', 'fa-check', '- Camel Safari'),
(162, 3, 'inclusion', 'fa-check', '- Cultural Folk Show'),
(163, 3, 'inclusion', 'fa-check', '- Desert Camping'),
(164, 3, 'inclusion', 'fa-check', '- Blue City Walk'),
(165, 3, 'inclusion', 'fa-check', '- Amber Fort Jeep Ride (optional)'),
(166, 3, 'inclusion', 'fa-check', 'Sightseeing'),
(167, 3, 'inclusion', 'fa-check', 'Sightseeing in a comfortable and sanitized vehicle as per the itinerary'),
(168, 3, 'inclusion', 'fa-check', 'Sightseeing spots mentioned in itinerary'),
(169, 3, 'exclusion', 'fa-times', 'Flights/Train tickets'),
(170, 3, 'exclusion', 'fa-times', 'Personal expenses'),
(171, 3, 'exclusion', 'fa-times', 'Tips'),
(172, 3, 'exclusion', 'fa-times', 'Entry fees for monuments (unless specified)'),
(173, 3, 'exclusion', 'fa-times', 'Optional activities'),
(611, 5, 'inclusion', 'fa-check', 'Accommodation for 1 Night in Jaisalmer'),
(612, 5, 'inclusion', 'fa-check', 'Meals as per the itinerary'),
(613, 5, 'inclusion', 'fa-check', 'All transfers and sightseeing in a private vehicle'),
(614, 5, 'inclusion', 'fa-check', 'Pick Up and Drop from Jaisalmer Airport/ Railway Station'),
(615, 5, 'inclusion', 'fa-check', 'Experienced driver and guide'),
(616, 5, 'inclusion', 'fa-check', 'All toll tax, parking, and fuel charges'),
(617, 5, 'inclusion', 'fa-check', 'Camel Safari at Sam Sand Dunes'),
(618, 5, 'exclusion', 'fa-times', 'Airfare or train fare'),
(619, 5, 'exclusion', 'fa-times', 'Monument and museum entrance fees'),
(620, 5, 'exclusion', 'fa-times', 'Any kind of personal expenses, such as tips or laundry'),
(621, 5, 'exclusion', 'fa-times', 'Anything not specifically mentioned in the inclusions'),
(622, 5, 'summary', 'fas fa-bed', 'Hotel'),
(623, 5, 'summary', 'fas fa-utensils', 'Meals'),
(624, 5, 'summary', 'fas fa-car', 'Transfers'),
(625, 5, 'summary', 'fas fa-camera-retro', 'Sightseeing'),
(626, 5, 'summary', 'fas fa-hiking', 'Activities'),
(659, 4, 'inclusion', 'fa-check', 'Accommodation for 6 Nights'),
(660, 4, 'inclusion', 'fa-check', 'Meals as per the itinerary'),
(661, 4, 'inclusion', 'fa-check', 'All transfers and sightseeing in a private vehicle'),
(662, 4, 'inclusion', 'fa-check', 'Pick Up and Drop from Airport/ Railway Station'),
(663, 4, 'inclusion', 'fa-check', 'Experienced driver'),
(664, 4, 'inclusion', 'fa-check', 'All toll tax, parking, and fuel charges'),
(665, 4, 'inclusion', 'fa-check', 'Camel Safari at Sam Sand Dunes'),
(666, 4, 'exclusion', 'fa-times', 'Airfare or train fare'),
(667, 4, 'exclusion', 'fa-times', 'Monument and museum entrance fees'),
(668, 4, 'exclusion', 'fa-times', 'Any kind of personal expenses, such as tips or laundry'),
(669, 4, 'exclusion', 'fa-times', 'Anything not specifically mentioned in the inclusions'),
(670, 4, 'summary', 'fas fa-bed', 'Hotels'),
(671, 4, 'summary', 'fas fa-utensils', 'Meals'),
(672, 4, 'summary', 'fas fa-car', 'Transfers'),
(673, 4, 'summary', 'fas fa-camera-retro', 'Sightseeing'),
(674, 4, 'summary', 'fas fa-hiking', 'Activities'),
(675, 6, 'inclusion', 'fa-check', 'Accommodation for 6 Nights'),
(676, 6, 'inclusion', 'fa-check', 'Meals as per the itinerary (Breakfast and Dinner)'),
(677, 6, 'inclusion', 'fa-check', 'All transfers and sightseeing in a private vehicle'),
(678, 6, 'inclusion', 'fa-check', 'Pick Up and Drop from Srinagar Airport'),
(679, 6, 'inclusion', 'fa-check', 'Shikara ride on Dal Lake'),
(680, 6, 'inclusion', 'fa-check', 'All toll tax, parking, and fuel charges'),
(681, 6, 'exclusion', 'fa-times', 'Airfare or train fare'),
(682, 6, 'exclusion', 'fa-times', 'Gondola ride tickets'),
(683, 6, 'exclusion', 'fa-times', 'Pony ride charges'),
(684, 6, 'exclusion', 'fa-times', 'Monument and museum entrance fees'),
(685, 6, 'exclusion', 'fa-times', 'Any kind of personal expenses, such as tips or laundry'),
(686, 6, 'exclusion', 'fa-times', 'Anything not specifically mentioned in the inclusions'),
(687, 6, 'summary', 'fas fa-bed', 'Hotel'),
(688, 6, 'summary', 'fas fa-utensils', 'Meals'),
(689, 6, 'summary', 'fas fa-car', 'Transfers'),
(690, 6, 'summary', 'fas fa-camera-retro', 'Sightseeing'),
(691, 7, 'inclusion', 'fa-check', 'Accommodation for 4 Nights in Srinagar'),
(692, 7, 'inclusion', 'fa-check', 'Daily breakfast and dinner'),
(693, 7, 'inclusion', 'fa-check', 'All transfers and sightseeing in a private vehicle'),
(694, 7, 'inclusion', 'fa-check', 'Pick Up and Drop from Srinagar Airport'),
(695, 7, 'inclusion', 'fa-check', 'Experienced driver'),
(696, 7, 'inclusion', 'fa-check', 'All toll tax, parking, and fuel charges'),
(697, 7, 'inclusion', 'fa-check', 'Shikara ride on Dal Lake'),
(698, 7, 'exclusion', 'fa-times', 'Airfare or train fare'),
(699, 7, 'exclusion', 'fa-times', 'Gondola ride fees in Gulmarg'),
(700, 7, 'exclusion', 'fa-times', 'Monument and museum entrance fees'),
(701, 7, 'exclusion', 'fa-times', 'Any kind of personal expenses, such as tips or laundry'),
(702, 7, 'exclusion', 'fa-times', 'Anything not specifically mentioned in the inclusions'),
(703, 7, 'summary', 'fas fa-bed', 'Hotel'),
(704, 7, 'summary', 'fas fa-utensils', 'Meals'),
(705, 7, 'summary', 'fas fa-car', 'Transfers'),
(706, 7, 'summary', 'fas fa-camera-retro', 'Sightseeing'),
(749, 8, 'inclusion', 'fa-check', 'Accommodation for 6 Nights'),
(750, 8, 'inclusion', 'fa-check', 'Meals as per the itinerary (Breakfast & Dinner)'),
(751, 8, 'inclusion', 'fa-check', 'All transfers and sightseeing in a private vehicle from Delhi to Delhi'),
(752, 8, 'inclusion', 'fa-check', 'Experienced and licensed driver'),
(753, 8, 'inclusion', 'fa-check', 'All toll tax, parking fees, and fuel charges'),
(754, 8, 'exclusion', 'fa-times', 'Airfare or train fare'),
(755, 8, 'exclusion', 'fa-times', 'Monument and museum entrance fees'),
(756, 8, 'exclusion', 'fa-times', 'Any kind of personal expenses, such as tips, laundry, or phone bills'),
(757, 8, 'exclusion', 'fa-times', 'Charges for any activities like horse riding, paragliding, etc.'),
(758, 8, 'exclusion', 'fa-times', 'Anything not specifically mentioned in the inclusions'),
(759, 8, 'summary', 'fas fa-bed', 'Hotel'),
(760, 8, 'summary', 'fas fa-utensils', 'Meals'),
(761, 8, 'summary', 'fas fa-car', 'Transfers'),
(762, 8, 'summary', 'fas fa-camera-retro', 'Sightseeing'),
(763, 9, 'inclusion', 'fa-check', 'Return Airport transfers on Private Basis'),
(764, 9, 'inclusion', 'fa-check', '06 Nights Accommodation with Daily Breakfast'),
(765, 9, 'inclusion', 'fa-check', 'All tours and return airport transfer on Private Basis'),
(766, 9, 'inclusion', 'fa-check', 'Traditional welcome with Garland & Mineral water.'),
(767, 9, 'inclusion', 'fa-check', 'Meet & Greet assistance at airport & transfer to hotel on PVT basis.'),
(768, 9, 'inclusion', 'fa-check', 'All entrance tickets and parking fee during tours mentioned above.'),
(769, 9, 'inclusion', 'fa-check', 'English Speaking Driver for All Tours and Transfers'),
(770, 9, 'inclusion', 'fa-check', 'Full Air Conditioned TOYOTA HIACE for All Tours and Transfers (AVANZA/XENIA in Nusa Penida)'),
(771, 9, 'inclusion', 'fa-check', '1 x Banana Boat Ride on Watersport'),
(772, 9, 'inclusion', 'fa-check', 'Inter Hotel Transfer'),
(773, 9, 'inclusion', 'fa-check', 'Return Fast Boat to Nusa Penida'),
(774, 9, 'inclusion', 'fa-check', 'Luggage Van for Return Airport Transfers & Inter Hotel Transfer'),
(775, 9, 'inclusion', 'fa-check', '1 x Bali Swing Aloha (Tandem Swing, Libra Swing, Single Swing, Adrenaline Swing, Bed Swing, Cute Bird nest,Cute Chicken nest,Little Bird Park,Swan Love)'),
(776, 9, 'inclusion', 'fa-check', '6 x Dinner at Indian Restaurant (DV1 Indian Meal Package)'),
(777, 9, 'exclusion', 'fa-times', 'Airfare & Taxes'),
(778, 9, 'exclusion', 'fa-times', 'Foreign Tourist Levy IDR 150,000/Pax'),
(779, 9, 'exclusion', 'fa-times', 'Visa & insurance charges'),
(780, 9, 'exclusion', 'fa-times', 'Any upgradation in hotel room category'),
(781, 9, 'exclusion', 'fa-times', 'Any meals other than specified above'),
(782, 9, 'exclusion', 'fa-times', 'Any sightseeing other than mentioned above'),
(783, 9, 'exclusion', 'fa-times', 'Any entrance fees other than mentioned above.'),
(784, 9, 'exclusion', 'fa-times', 'Any item of personal nature like tips, laundry, telephone calls etc.'),
(785, 9, 'exclusion', 'fa-times', 'All matter and expenses related with the pandemic.'),
(786, 9, 'summary', 'fas fa-bed', 'Hotel'),
(787, 9, 'summary', 'fas fa-utensils', 'Meals'),
(788, 9, 'summary', 'fas fa-car', 'Transfers'),
(789, 9, 'summary', 'fas fa-camera-retro', 'Sightseeing'),
(790, 9, 'summary', 'fas fa-hiking', 'Activities'),
(791, 10, 'inclusion', 'fa-check', 'Accommodation for 1 Night in Jawai'),
(792, 10, 'inclusion', 'fa-check', 'Accommodation for 2 Nights in Udaipur'),
(793, 10, 'inclusion', 'fa-check', 'Meals as per the itinerary (Breakfast & Dinner)'),
(794, 10, 'inclusion', 'fa-check', 'All transfers and sightseeing in a private air-conditioned vehicle from Jaipur'),
(795, 10, 'inclusion', 'fa-check', 'Evening Leopard Safari in Jawai'),
(796, 10, 'inclusion', 'fa-check', 'All toll tax, parking, and fuel charges'),
(797, 10, 'exclusion', 'fa-times', 'Airfare or train fare'),
(798, 10, 'exclusion', 'fa-times', 'Monument and museum entrance fees'),
(799, 10, 'exclusion', 'fa-times', 'Any kind of personal expenses, such as tips or laundry'),
(800, 10, 'exclusion', 'fa-times', 'Lunch and any other meals not mentioned'),
(801, 10, 'exclusion', 'fa-times', 'Anything not specifically mentioned in the inclusions'),
(802, 10, 'summary', 'fas fa-bed', 'Hotel'),
(803, 10, 'summary', 'fas fa-utensils', 'Meals'),
(804, 10, 'summary', 'fas fa-car', 'Transfers'),
(805, 10, 'summary', 'fas fa-camera-retro', 'Sightseeing'),
(806, 10, 'summary', 'fas fa-hiking', 'Activities'),
(807, 11, 'inclusion', 'fa-check', 'Accommodation for 6 Nights (4 in Dubai, 2 in Abu Dhabi)'),
(808, 11, 'inclusion', 'fa-check', 'Daily breakfast'),
(809, 11, 'inclusion', 'fa-check', 'All transfers and sightseeing in a private air-conditioned vehicle'),
(810, 11, 'inclusion', 'fa-check', 'Dhow Cruise with dinner'),
(811, 11, 'inclusion', 'fa-check', 'Desert Safari with BBQ Dinner'),
(812, 11, 'inclusion', 'fa-check', 'Entrance tickets to Ferrari World'),
(813, 11, 'inclusion', 'fa-check', 'All toll tax, parking, and fuel charges'),
(814, 11, 'exclusion', 'fa-times', 'International airfare and visa fees'),
(815, 11, 'exclusion', 'fa-times', 'Entrance fees to Burj Khalifa, water parks, or other optional activities'),
(816, 11, 'exclusion', 'fa-times', 'Lunches and dinners unless specified'),
(817, 11, 'exclusion', 'fa-times', 'Any kind of personal expenses, such as tips or laundry'),
(818, 11, 'exclusion', 'fa-times', 'Anything not specifically mentioned in the inclusions'),
(819, 11, 'summary', 'fas fa-bed', 'Hotel'),
(820, 11, 'summary', 'fas fa-utensils', 'Meals'),
(821, 11, 'summary', 'fas fa-car', 'Transfers'),
(822, 11, 'summary', 'fas fa-camera-retro', 'Sightseeing'),
(823, 11, 'summary', 'fas fa-parachute-box', 'Activities');

-- --------------------------------------------------------

--
-- Table structure for table `package_itinerary`
--

CREATE TABLE `package_itinerary` (
  `id` int(11) NOT NULL,
  `package_id` int(11) DEFAULT NULL,
  `day_num` int(11) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `details` text DEFAULT NULL,
  `hotel_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `package_itinerary`
--

INSERT INTO `package_itinerary` (`id`, `package_id`, `day_num`, `title`, `location`, `details`, `hotel_id`) VALUES
(38, 3, 1, 'Arrival in Jaipur', NULL, '[\"Arrive at Jaipur airport\\/railway station. Private transfer to hotel. Evening visit to Birla Mandir and local market. Overnight in Jaipur.\"]', NULL),
(39, 3, 2, 'Jaipur Sightseeing', NULL, '[\"Breakfast at hotel. Visit Amber Fort (with optional elephant\\/jeep ride), City Palace, Jantar Mantar, and Hawa Mahal. Evening at leisure. Overnight in Jaipur.\"]', NULL),
(40, 3, 3, 'Jaipur to Jodhpur (Approx. 6 hrs drive)', NULL, '[\"Breakfast and check-out. Drive to Jodhpur. En route stop at Ajmer\\/Pushkar (optional). Arrive and check-in. Evening stroll in Clock Tower market. Overnight in Jodhpur.\"]', NULL),
(41, 3, 4, 'Jodhpur Sightseeing', NULL, '[\"Breakfast at hotel. Visit Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace. Explore the Blue City lanes. Optional ziplining at Mehrangarh. Overnight in Jodhpur.\"]', NULL),
(42, 3, 5, 'Jodhpur to Jaisalmer (Approx. 5 hrs drive)', NULL, '[\"Breakfast and check-out. Drive to Jaisalmer. En route visit to Kuldhara (abandoned village). Arrive and check-in. Evening visit to Gadisar Lake. Overnight in Jaisalmer.\"]', NULL),
(43, 3, 6, 'Jaisalmer Fort & Desert Experience', NULL, '[\"Breakfast at hotel. Visit Jaisalmer Fort, Patwon ki Haveli, and local markets. Afternoon transfer to Sam Sand Dunes. Enjoy camel safari, sunset, cultural folk show, and dinner at desert camp. Overnight in desert camp.\"]', NULL),
(44, 3, 7, 'Departure from Jaisalmer', NULL, '[\"Breakfast at camp. Transfer to Jaisalmer railway station\\/airport for onward journey.\"]', NULL),
(135, 5, 1, 'Arrival and Jaisalmer City Tour', 'Jaisalmer', '[\"- Arrive at Jaisalmer and transfer to your pre-booked hotel.\",\"- Visit the magnificent Jaisalmer Fort, a UNESCO World Heritage Site.\",\"- Explore the narrow lanes and discover the stunning Patwon Ki Haveli.\",\"- In the evening, enjoy a serene boat ride on Gadisar Lake.\"]', NULL),
(136, 5, 2, 'Desert Adventure and Departure', 'Sam Sand Dunes', '[\"- After breakfast, proceed to the famous Sam Sand Dunes.\",\"- Enjoy an exhilarating camel safari over the golden sands.\",\"- Witness a breathtaking sunset over the vast Thar Desert.\",\"- Later, you will be dropped at the airport\\/railway station for your departure.\"]', NULL),
(151, 4, 1, 'Arrival in Jaipur - The Pink City', 'Jaipur', '[\"- Arrive at Jaipur and transfer to your hotel.\",\"- In the evening, visit the Birla Mandir Temple.\",\"- Explore the local markets for some souvenir shopping.\"]', NULL),
(152, 4, 2, 'Jaipur City Tour', 'Jaipur', '[\"- After breakfast, visit the majestic Amber Fort.\",\"- Stop for a photo at the Jal Mahal (Water Palace).\",\"- Explore the City Palace and its museums.\",\"- Visit the iconic Hawa Mahal (Palace of Winds).\"]', NULL),
(153, 4, 3, 'Jaipur to Jodhpur - The Blue City', 'Jodhpur', '[\"- After breakfast, drive to Jodhpur.\",\"- Check-in to your hotel upon arrival.\",\"- Spend the evening at leisure or explore the Clock Tower market.\"]', NULL),
(154, 4, 4, 'Jodhpur City Tour', 'Jodhpur', '[\"- Visit the formidable Mehrangarh Fort.\",\"- Explore the serene Jaswant Thada.\",\"- Stroll through the Umaid Bhawan Palace Museum.\"]', NULL),
(155, 4, 5, 'Jodhpur to Jaisalmer - The Golden City', 'Jaisalmer', '[\"- After breakfast, drive to Jaisalmer.\",\"- In the evening, head to the Sam Sand Dunes for a camel safari.\",\"- Enjoy a traditional Rajasthani dinner with folk music and dance.\"]', NULL),
(156, 4, 6, 'Jaisalmer City Tour', 'Jaisalmer', '[\"- Explore the living Jaisalmer Fort.\",\"- Visit the intricately carved Patwon Ki Haveli.\",\"- Enjoy a boat ride on Gadisar Lake.\"]', NULL),
(157, 4, 7, 'Departure from Jaisalmer', 'Jaisalmer', '[\"- After breakfast, you will be dropped at the airport\\/railway station for your departure.\"]', NULL),
(158, 6, 1, 'Arrival in Srinagar', 'Srinagar', '[\"- Arrive at Srinagar Airport and transfer to your houseboat.\",\"- In the evening, enjoy a romantic Shikara ride on Dal Lake.\",\"- Overnight stay at the houseboat.\"]', NULL),
(159, 6, 2, 'Srinagar Local Sightseeing', 'Srinagar', '[\"- After breakfast, visit the famous Mughal Gardens: Nishat Bagh and Shalimar Bagh.\",\"- Explore the old city and visit the Shankaracharya Temple.\",\"- Evening at leisure for shopping or personal activities.\"]', NULL),
(160, 6, 3, 'Excursion to Sonmarg', 'Sonmarg', '[\"- After breakfast, proceed for a full-day excursion to Sonmarg.\",\"- Visit the Thajiwas Glacier (on a pony or by foot).\",\"- Enjoy the scenic beauty of the \'Meadow of Gold\'.\",\"- Return to Srinagar in the evening.\"]', NULL),
(161, 6, 4, 'Srinagar to Gulmarg', 'Gulmarg', '[\"- After breakfast, drive to Gulmarg.\",\"- Check-in to your hotel and relax.\",\"- Enjoy a leisurely walk in the \'Meadow of Flowers\'.\"]', NULL),
(162, 6, 5, 'Gulmarg Sightseeing', 'Gulmarg', '[\"- After breakfast, enjoy the famous Gondola ride (Phase 1).\",\"- Indulge in activities like horse riding or a romantic walk.\",\"- Overnight stay in Gulmarg.\"]', NULL),
(163, 6, 6, 'Gulmarg to Srinagar', 'Srinagar', '[\"- After breakfast, drive back to Srinagar.\",\"- Check-in to your hotel.\",\"- Rest of the day is free for leisure or shopping.\"]', NULL),
(164, 6, 7, 'Departure from Srinagar', 'Srinagar', '[\"- After breakfast, you will be dropped at the Srinagar Airport for your departure.\"]', NULL),
(165, 7, 1, 'Arrival in Srinagar', 'Srinagar', '[\"- Arrive at Srinagar Airport and transfer to your hotel\\/houseboat.\",\"- In the evening, enjoy a relaxing Shikara ride on the iconic Dal Lake.\",\"- Witness the beautiful sunset over the Zabarwan Mountains.\",\"- Overnight stay in Srinagar.\"]', NULL),
(166, 7, 2, 'Srinagar Local Sightseeing', 'Srinagar', '[\"- After breakfast, visit the famous Mughal Gardens: Nishat Bagh and Shalimar Bagh.\",\"- Explore the old city and visit the Shankaracharya Temple.\",\"- In the evening, you can explore the local markets for some souvenir shopping.\",\"- Overnight stay in Srinagar.\"]', NULL),
(167, 7, 3, 'Excursion to Gulmarg', 'Gulmarg', '[\"- After breakfast, drive to Gulmarg, the \'Meadow of Flowers\'.\",\"- Enjoy the scenic drive which takes around 2 hours.\",\"- Take the famous Gondola ride (Phase 1 & 2) for panoramic views of the snow-capped mountains.\",\"- Indulge in adventure activities like skiing, snowboarding, or a pony ride.\",\"- Return to Srinagar in the evening for an overnight stay.\"]', NULL),
(168, 7, 4, 'Day at Leisure in Srinagar', 'Srinagar', '[\"- Today is at your leisure to explore Srinagar on your own.\",\"- You can opt for a visit to the Dachigam National Park.\",\"- Alternatively, you can relax and enjoy the serene beauty of Dal Lake.\",\"- Overnight stay in Srinagar.\"]', NULL),
(169, 7, 5, 'Departure from Srinagar', 'Srinagar', '[\"- After breakfast, check out from the hotel\\/houseboat.\",\"- You will be transferred to Srinagar Airport for your onward journey.\",\"- Depart with beautiful memories of your Kashmir adventure.\"]', NULL),
(191, 8, 1, 'Delhi to Dharamshala', 'Dharamshala', '[\"- Begin your journey with an overnight drive from Delhi to Dharamshala.\",\"- Arrive in Dharamshala in the morning and check into your hotel.\",\"- Spend the rest of the day at leisure, acclimatizing to the altitude.\"]', NULL),
(192, 8, 2, 'Dharamshala & Mcleodganj Sightseeing', 'Mcleodganj', '[\"- Visit the famous Dalai Lama Temple Complex.\",\"- Explore the serene Bhagsu Nag Temple and the nearby waterfall.\",\"- Walk to the beautiful St. John in the Wilderness Church.\",\"- Stroll through the vibrant Tibetan market for souvenirs.\"]', NULL),
(193, 8, 3, 'Exploring Dharamkot', 'Dharamkot', '[\"- Take a short trek to the quaint village of Dharamkot.\",\"- Enjoy panoramic views of the Dhauladhar mountain range.\",\"- Experience the hippie culture and try out different cuisines at local cafes.\",\"- Evening at leisure to explore more of Mcleodganj.\"]', NULL),
(194, 8, 4, 'Dharamshala to Dalhousie', 'Dalhousie', '[\"- After breakfast, drive to the charming hill station of Dalhousie.\",\"- Check into your hotel upon arrival.\",\"- Spend the evening strolling along the Mall Road.\",\"- Enjoy the colonial architecture and serene environment.\"]', NULL),
(195, 8, 5, 'Excursion to Khajjiar', 'Khajjiar', '[\"- Proceed for a day trip to Khajjiar, the \'Mini Switzerland of India\'.\",\"- Enjoy the lush green meadows and the beautiful Khajjiar Lake.\",\"- You can opt for activities like zorbing or horse riding.\",\"- Return to Dalhousie in the evening.\"]', NULL),
(196, 8, 6, 'Dalhousie Local Sightseeing', 'Dalhousie', '[\"- Visit Panchpula, a picturesque spot with gushing streams.\",\"- Explore Subhash Baoli, a perennial spring with historical significance.\",\"- Drive to Dainkund Peak for a breathtaking 360-degree view.\",\"- Return to your hotel for an overnight stay.\"]', NULL),
(197, 8, 7, 'Departure from Dalhousie', 'Delhi', '[\"- After breakfast, check out from the hotel.\",\"- Drive back to Delhi with fond memories of your Himachal vacation.\",\"- You will be dropped at your desired location in Delhi.\"]', NULL),
(198, 9, 1, 'Arrival in Bali', 'Kuta', '[\"- Arrive at the airport and get transferred to your hotel on a private basis.\",\"- Enjoy a delicious dinner at an Indian Restaurant.\"]', NULL),
(199, 9, 2, 'Water Sports and Temple Visit', 'Benoa & Uluwatu', '[\"- Experience a full day at Benoa with a thrilling Banana Boat Ride.\",\"- Visit the stunning Uluwatu Temple, perched on a clifftop.\",\"- Enjoy dinner at an Indian Restaurant.\"]', NULL),
(200, 9, 3, 'Nusa Penida Exploration', 'Nusa Penida', '[\"- Take a full day tour to Nusa Penida island.\",\"- Visit the famous Broken Beach, Angel\'s Billabong, and Kelingking Beach.\",\"- Relax at Bubu Beach.\",\"- Enjoy dinner at an Indian Restaurant.\"]', NULL),
(201, 9, 4, 'Volcano Views and Cultural Immersion', 'Kintamani & Ubud', '[\"- Go on a full day tour to see the Kintamani Volcano.\",\"- Explore the Ubud Art Village, including Tohpati, Celuk, and Mas.\",\"- Visit a coffee plantation and enjoy the Aloha Bali Swing.\",\"- Enjoy dinner at an Indian Restaurant.\"]', NULL),
(202, 9, 5, 'Temples and Iconic Gates', 'Bedugul & Tanah Lot', '[\"- Enjoy a full day tour to Bedugul to see the Ulun Danu Beratan Temple.\",\"- Take photos at the iconic Handara Gate.\",\"- Visit the famous Tanah Lot temple.\",\"- Transfer to your new hotel and have dinner at an Indian Restaurant.\"]', NULL),
(203, 9, 6, 'Wildlife Adventure', 'Taman Safari Bali', '[\"- Spend a full day at Taman Safari Bali with the Jungle Hopper package.\",\"- Get up close with various animals in a safari journey.\",\"- Enjoy dinner at an Indian Restaurant.\"]', NULL),
(204, 9, 7, 'Departure', 'Bali', '[\"- After breakfast, you will be transferred to the airport for your departure.\"]', NULL),
(205, 10, 1, 'Jaipur to Jawai & Evening Safari', 'Jawai', '[\"- Your trip begins with a pickup from Jaipur and a drive to Jawai.\",\"- Check-in to your jungle camp and relax for a while.\",\"- In the evening, head out for an exciting leopard safari in the wilderness.\",\"- Return to the camp for dinner and an overnight stay.\"]', NULL),
(206, 10, 2, 'Travel to Udaipur', 'Udaipur', '[\"- After breakfast, check-out from the camp in Jawai.\",\"- Drive to the beautiful city of Udaipur.\",\"- Upon arrival, check-in to your hotel and spend the rest of the day at leisure.\",\"- Enjoy an overnight stay in Udaipur.\"]', NULL),
(207, 10, 3, 'Udaipur City Sightseeing', 'Udaipur', '[\"- After breakfast, proceed for a full day of sightseeing in Udaipur.\",\"- Visit the majestic City Palace, perched on the banks of Lake Pichola.\",\"- Explore the beautiful Saheliyon Ki Bari and Jagdish Temple.\",\"- In the evening, enjoy a scenic boat ride on Lake Pichola.\",\"- Return to your hotel for an overnight stay.\"]', NULL),
(208, 10, 4, 'Departure to Jaipur', 'Jaipur', '[\"- Enjoy a final breakfast in Udaipur.\",\"- Check-out from the hotel and begin your drive back to Jaipur.\",\"- You will be dropped at your desired location in Jaipur, marking the end of the tour.\"]', NULL),
(209, 11, 1, 'Arrival in Dubai & Dhow Cruise Dinner', 'Dubai', '[\"- Arrive at Dubai International Airport and transfer to your hotel.\",\"- In the evening, enjoy a relaxing Dhow cruise dinner along the Dubai Creek.\",\"- Witness the glittering city skyline from the water.\"]', NULL),
(210, 11, 2, 'Dubai City Tour & Desert Adventure', 'Dubai', '[\"- Morning tour of Dubai visiting Dubai Mall and the iconic Burj Khalifa.\",\"- Later, head to the desert for a thrilling 4x4 dune bashing session.\",\"- Enjoy sandboarding, camel riding, and a traditional BBQ dinner at a desert camp.\"]', NULL),
(211, 11, 3, 'Extreme Adventure Day', 'Dubai', '[\"- Morning free for an optional Skydive over The Palm Jumeirah.\",\"- Alternatively, visit Aquaventure Waterpark for thrilling water slides.\",\"- Spend the afternoon at IMG Worlds of Adventure, a massive indoor theme park.\"]', NULL),
(212, 11, 4, 'Transfer to Abu Dhabi & Ferrari World', 'Abu Dhabi', '[\"- After breakfast, drive to Abu Dhabi (approx. 1.5 hours).\",\"- Check into your hotel on Yas Island.\",\"- Head to Ferrari World to ride the Formula Rossa, the world\'s fastest roller coaster.\"]', NULL),
(213, 11, 5, 'Yas Island Theme Parks', 'Abu Dhabi', '[\"- Spend the day at Yas Waterworld, with over 40 rides and slides.\",\"- Or, explore the enchanting Warner Bros. World Abu Dhabi.\",\"- Enjoy the evening at Yas Marina Circuit.\"]', NULL),
(214, 11, 6, 'Abu Dhabi City Tour & Return to Dubai', 'Abu Dhabi / Dubai', '[\"- Visit the magnificent Sheikh Zayed Grand Mosque in the morning.\",\"- Explore the Emirates Palace and the Abu Dhabi Corniche.\",\"- Drive back to Dubai in the late afternoon for your last night.\"]', NULL),
(215, 11, 7, 'Departure', 'Dubai', '[\"- Enjoy a final breakfast in Dubai.\",\"- Depending on your flight schedule, do some last-minute souvenir shopping.\",\"- Transfer to Dubai International Airport for your departure.\"]', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `package_offers`
--

CREATE TABLE `package_offers` (
  `id` int(11) NOT NULL,
  `package_id` int(11) DEFAULT NULL,
  `code` varchar(50) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `package_offers`
--

INSERT INTO `package_offers` (`id`, `package_id`, `code`, `description`) VALUES
(11, 3, 'SEASONSALE15', 'Avail Season offers upto 40% OFF'),
(12, 3, 'GROUPOFF10', '5% off for groups of 8+!'),
(13, 3, 'EARLYBIRD5', 'Book 60 days in advance for 10% off!'),
(74, 5, 'SEASONSALE15', 'Avail Season offers upto 40% OFF'),
(75, 5, 'GROUPOFF10', '5% off for groups of 8+!'),
(76, 5, 'EARLYBIRD5', 'Book 60 days in advance for 10% off!'),
(83, 4, 'SEASONSALE15', 'Avail Season offers upto 40% OFF'),
(84, 4, 'GROUPOFF10', '5% off for groups of 8+!'),
(85, 6, 'GROUPOFF10', '5% off for groups of 8+!'),
(86, 6, 'SEASONSALE15', 'Avail Season offers upto 40% OFF'),
(87, 6, 'EARLYBIRD5', 'Book 60 days in advance for 10% off!'),
(88, 7, 'SEASONSALE15', 'Avail Season offers upto 40% OFF'),
(89, 7, 'GROUPOFF10', '5% off for groups of 8+!'),
(90, 7, 'EARLYBIRD5', 'Book 60 days in advance for 10% off!'),
(100, 8, 'SEASONSALE15', 'Avail Season offers upto 40% OFF'),
(101, 8, 'GROUPOFF10', '5% off for groups of 8+!'),
(102, 8, 'EARLYBIRD5', 'Book 60 days in advance for 10% off!'),
(103, 9, 'EARLYBIRD5', 'Book 60 days in advance for 10% off!'),
(104, 9, 'SEASONSALE15', 'Avail Season offers upto 40% OFF'),
(105, 9, 'GROUPOFF10', '5% off for groups of 8+!'),
(106, 10, 'EARLYBIRD5', 'Book 60 days in advance for 10% off!'),
(107, 11, 'EARLYBIRD5', 'Book 60 days in advance for 10% off!'),
(108, 11, 'GROUPOFF10', '5% off for groups of 8+!');

-- --------------------------------------------------------

--
-- Table structure for table `regions`
--

CREATE TABLE `regions` (
  `id` int(11) NOT NULL,
  `slug` varchar(50) NOT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_desc` text DEFAULT NULL,
  `meta_keywords` text DEFAULT NULL,
  `hero_bg_image` varchar(255) DEFAULT NULL,
  `hero_title` varchar(255) DEFAULT NULL,
  `hero_subtitle` varchar(255) DEFAULT NULL,
  `intro_heading` varchar(255) DEFAULT NULL,
  `intro_text` text DEFAULT NULL,
  `intro_stats` longtext DEFAULT NULL,
  `lightbox_heading` varchar(255) DEFAULT NULL,
  `lightbox_content` longtext DEFAULT NULL,
  `lightbox_stats` longtext DEFAULT NULL,
  `season_data` longtext DEFAULT NULL,
  `cta_heading` varchar(255) DEFAULT NULL,
  `cta_text` text DEFAULT NULL,
  `cta_btn_text` varchar(50) DEFAULT NULL,
  `cta_bg_image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `regions`
--

INSERT INTO `regions` (`id`, `slug`, `meta_title`, `meta_desc`, `meta_keywords`, `hero_bg_image`, `hero_title`, `hero_subtitle`, `intro_heading`, `intro_text`, `intro_stats`, `lightbox_heading`, `lightbox_content`, `lightbox_stats`, `season_data`, `cta_heading`, `cta_text`, `cta_btn_text`, `cta_bg_image`) VALUES
(14, 'himachal', 'Himachal Pradesh Tourism: Best Places to Visit & Travel Guide', 'Explore Himachal Pradesh with our expertly curated tours featuring scenic hill stations, snow-capped mountains, adventure activities, ancient temples, and serene valleys. Book customizable Himachal tour packages for Shimla, Manali, Dharamshala, Dalhousie and more, with comfortable stays, local guides, and hassle-free travel planning.', 'Himachal tours, Himachal travel, Himachal tourism, Himachal tour packages, best places in Himachal, Himachal sightseeing, Himachal attractions, Himachal holiday packages, Himachal itinerary, Himachal travel guide, Himachal hill station tours, Himachal adventure tours, Himachal trekking tours, Himachal family tours, Himachal honeymoon packages, Himachal group tours, Himachal weekend getaways, Himachal nature tours, Himachal cultural tours, Himachal temple tours, Himachal valley tours, Himachal snow tours, Himachal summer tours, Himachal winter tours, Himachal road trip, Himachal biking tours, Shimla tour packages, Manali tour packages, Dharamshala tour packages, Dalhousie tour packages, Spiti Valley tours, Kinnaur tours, Kasol tours, Himachal customizable tour packages', 'images/hero_692eaebbb60b5.jpg', 'Himachal Hymn Hills', 'Unveiling the Majestic Landscapes and Timeless Charm of Himachal Hills', 'Mystic Himalayas: Exploring the Hidden Charms of Himachal Pradesh', 'Discover the enchanting beauty of Himachal Pradesh, where snow-capped Himalayas, lush valleys, and serene hill stations like Shimla and Manali create the perfect escape for nature lovers and adventure seekers. Explore Himachal tourism gems, from trekking and camping to spiritual retreats and local Himachali culture, for an unforgettable mountain getaway.', NULL, 'Discover the Wonders of Himachal – Plan Your Adventure Today!', 'Escape to snow‑capped peaks, lush valleys, and crystal‑clear rivers. From thrilling treks and serene hill stations to rich local culture and cuisine, Himachal has an experience for every traveler. Book your Himachal adventure now and turn your mountain dreams into reality.', NULL, NULL, 'Discover the Wonders of Himachal – Plan Your Adventure Today!', 'Book your Himachal adventure now and turn your mountain dreams into reality.', 'Contact Now', 'images/cta_692eaebd08c04.jpg'),
(15, 'kashmir', 'Kashmir Tours & Activites', 'Discover the breathtaking beauty of Kashmir with our expertly curated tours. Explore snow-capped mountains, serene Dal Lake, vibrant Srinagar gardens, Gulmarg, Pahalgam and more. Book your Kashmir tour package for unforgettable landscapes, adventure, houseboat stays and authentic local culture.', 'Kashmir tours, Kashmir travel, Kashmir tourism, Kashmir tour packages, best places in Kashmir, Kashmir sightseeing, Kashmir attractions, Kashmir holiday packages, Kashmir itinerary, Kashmir travel guide, Kashmir honeymoon packages, Kashmir family tour packages, Kashmir budget tours, luxury Kashmir tours, Kashmir valley tours, Kashmir houseboat tours, Kashmir shikara rides, Kashmir lake tours, Dal Lake tours, Gulmarg tours, Pahalgam tours, Sonamarg tours, Srinagar tours, Kashmir snow tours, Kashmir winter tours, Kashmir summer tours, Kashmir adventure tours, Kashmir trekking tours, Kashmir skiing tours, Kashmir gondola ride tours, Kashmir photography tours, Kashmir cultural tours, Kashmir heritage tours, Kashmir spiritual tours, Kashmir nature tours, Kashmir wildlife tours, Kashmir garden tours, Kashmir tulip festival tours, Kashmir pilgrimage tours, Vaishno Devi tour packages, Amarnath Yatra packages, Kashmir group tours, Kashmir private tours, 3 days Kashmir tour, 4 days Kashmir tour, 5 days Kashmir tour, 6 days Kashmir tour, 7 days Kashmir tour, best time to visit Kashmir, Kashmir tourism packages from Delhi, Kashmir tourism packages from Mumbai, Kashmir tourism packages from Bangalore, Kashmir tourism packages from Kolkata, Kashmir tour packages from Ahmedabad, Srinagar tour packages, Gulmarg tour packages, Pahalgam tour packages, Sonamarg tour packages, Kashmir honeymoon trips, Kashmir couple tours, Kashmir family holidays, Kashmir road trip, Kashmir itinerary for 5 days, Kashmir itinerary for 7 days, affordable Kashmir tour, Kashmir tour deals, Kashmir holiday offers, Kashmir travel planner, Kashmir local experiences, offbeat Kashmir tours', 'images/hero_692df44608b4f.jpg', 'Whispers of Kashmir', 'Echoes from the Valleys of Time', 'Mystical Kashmir: Unveiling the Crown of the Himalayas', 'Discover the enchanting beauty of Kashmir, where snow-capped Himalayas, emerald valleys, and crystal-clear lakes create the ultimate paradise for nature lovers and adventure seekers. Explore Kashmir tourism, Srinagar houseboats, Gulmarg skiing, and Pahalgam trekking for an unforgettable travel experience in Incredible India.', NULL, 'Discover the Beauty of Kashmir – Plan Your Adventure Today!', 'Unveil snow-capped peaks, serene lakes, and vibrant valleys—book your Kashmir getaway now and turn your dream vacation into reality.', NULL, NULL, 'Contact Now', 'Discover the Beauty of Kashmir – Plan Your Adventure Today!', 'Book Now', 'images/cta_692df44754cbb.jpg'),
(17, 'rajasthan', 'Rajasthan Tourism: Explore Royal Heritage & Culture', 'Discover the vibrant culture, majestic forts, and royal heritage of Rajasthan. Explore top tourist attractions, desert safaris, palaces, and unique experiences in India’s Land of Kings. Plan your unforgettable Rajasthan tour today!', 'Rajasthan tours, Rajasthan travel, Rajasthan tourism, Rajasthan tour packages, Rajasthan holiday packages, Rajasthan vacation packages, Rajasthan trip planning, Rajasthan itinerary, Rajasthan travel guide, Rajasthan travel tips, Rajasthan tour itineraries, Rajasthan family tour packages, Rajasthan honeymoon packages, Rajasthan luxury tours, Rajasthan budget tours, Rajasthan group tours, Rajasthan private tours, customized Rajasthan tours, Rajasthan golden triangle tours, Rajasthan car rentals with driver, Rajasthan tour operator, best Rajasthan tour company, best places in Rajasthan, top tourist places in Rajasthan, famous cities of Rajasthan, Jaipur tour packages, Udaipur tour packages, Jodhpur tour packages, Jaisalmer tour packages, Bikaner tour packages, Pushkar tour packages, Mount Abu tour packages, Ajmer Sharif tour, Ranthambore tour packages, Chittorgarh tour, Bundi tour, Alwar tour, Shekhawati tour, Bharatpur bird sanctuary tour, best time to visit Rajasthan, where to go in Rajasthan, Rajasthan sightseeing, Rajasthan attractions, Rajasthan tourist attractions, forts and palaces of Rajasthan, Rajasthan historical sites, UNESCO sites in Rajasthan, Hawa Mahal tour, Amber Fort tour, Mehrangarh Fort tour, City Palace Udaipur tour, Jaisalmer Fort tour, Junagarh Fort tour, Nahargarh Fort tour, Kumbhalgarh Fort tour, Chittorgarh Fort tour, Lake Pichola boat ride, Jal Mahal visit, Jaipur sightseeing tour, Udaipur sightseeing tour, Jodhpur sightseeing tour, Jaisalmer sightseeing tour, Rajasthan desert tours, Rajasthan Thar Desert tours, Jaisalmer desert safari, Sam sand dunes safari, Khuri desert safari, camel safari in Rajasthan, jeep safari in Rajasthan, Rajasthan desert camp stay, Rajasthan dune bashing, Rajasthan desert camping packages, overnight desert safari Rajasthan, Rajasthan desert festival tours, Rajasthan cultural tours, Rajasthan heritage tours, Rajasthan palace tours, Rajasthan history tours, Rajasthan village tours, Rajasthan rural tours, Rajasthan offbeat tours, Rajasthan festival tours, Pushkar Fair tour packages, Desert Festival Jaisalmer tour, Teej festival tour, Gangaur festival tour, Rajasthan folk dance shows, Rajasthani music and dance, Rajasthani culture experiences, Rajasthani cooking classes, craft tours in Rajasthan, textile tours Rajasthan, Rajasthan wildlife tours, Rajasthan safari tours, Ranthambore wildlife safari, Sariska tiger safari, Keoladeo bird sanctuary tour, Bharatpur birding tours, leopard safari in Rajasthan, Jhalana leopard safari, Jawai leopard safari, Rajasthan nature tours, Rajasthan photography tours, Rajasthan adventure tours, hot air balloon in Rajasthan, hot air balloon in Jaipur, zipline in Rajasthan, trekking in Rajasthan, sandboarding in Rajasthan, cycling tours in Rajasthan, motorcycle tours in Rajasthan, luxury Rajasthan tours, Rajasthan palace stays, heritage hotel stays Rajasthan, stay in forts and palaces Rajasthan, boutique hotels Rajasthan, luxury train Palace on Wheels, luxury desert camps Rajasthan, 5 star Rajasthan tour packages, Jaipur tours, Jaipur travel, Jaipur tourism, Jaipur sightseeing, Jaipur attractions, Jaipur holiday packages, Jaipur tour itinerary, Pink City tour, same day Jaipur tour from Delhi, Jaipur weekend getaway, Udaipur tours, Udaipur travel, Udaipur tourism, Udaipur sightseeing, Udaipur attractions, Udaipur honeymoon packages, Udaipur lake city tour, boat ride in Udaipur, Jodhpur tours, Jodhpur travel, Jodhpur tourism, Jodhpur sightseeing, Jodhpur blue city tour, Mehrangarh Fort tour, Jaisalmer tours, Jaisalmer travel, Jaisalmer tourism, Jaisalmer sightseeing, Golden City tour, Jaisalmer fort and desert safari packages, Rajasthan 5 days itinerary, Rajasthan 7 days itinerary, Rajasthan 10 days itinerary, Rajasthan 2 week itinerary, Delhi Agra Rajasthan tour, Rajasthan golden triangle with Ranthambore, Rajasthan with Varanasi tour, Rajasthan with Gujarat tour', 'images/hero_692edde9aaa66.jpg', 'Rajasthan Dreamscape Odyssey', 'Exploring the Enchanting Landscapes and Timeless Heritage of Rajasthan', 'Exploring the Vibrant Culture and Heritage of Rajasthan', 'Discover the vibrant culture and majestic forts of Rajasthan, India’s royal desert state. Explore Rajasthan tourism for unforgettable heritage, palaces, and colorful festivals.', NULL, 'Explore Rajasthan', 'Uncover the Royal Wonders of Rajasthan', NULL, NULL, 'Rajasthan Tours', 'Explore Rajasthan. Uncover the Royal Wonders of Rajasthan', 'Padharo', 'images/cta_692edde9bde0f.jpg'),
(19, 'kerala', 'Kerala Tourism: Explore God’s Own Country', 'Discover enchanting Kerala, India’s tropical paradise, with lush backwaters, serene beaches, misty hill stations, wildlife sanctuaries, and rich culture. Plan your Kerala tour for houseboat cruises, ayurvedic retreats, spice plantations, and unforgettable sunrise views.', 'Kerala tours, Kerala travel, Kerala tourism, Kerala tour packages, best places in Kerala, Kerala sightseeing, Kerala attractions, Kerala holiday packages, Kerala itinerary, Kerala travel guide, Kerala backwater tours, Kerala houseboat tours, Kerala ayurveda tours, Kerala wellness tours, Kerala hill station tours, Kerala beach tours, Kerala honeymoon packages, Kerala family tour packages, Kerala cultural tours, Kerala heritage tours, Kerala wildlife tours, Kerala adventure tours, Kerala village tours, Kerala eco tours, Kerala monsoon tours, Kerala nature tours, Kerala luxury tours, Kerala budget tours, Kerala spiritual tours, North Kerala tours, South Kerala tours, Kerala road trips, Kerala weekend getaways, Kerala photography tours, Kerala food tours, Kerala temple tours, Kerala festival tours, Munnar tour packages, Alleppey backwater tours, Kochi sightseeing tours, Thekkady wildlife tours, Wayanad tour packages', 'images/hero_692ec5d5e2bd3.jpg', 'Emerald Kerala Dreams', 'Exploring the Timeless Beauty of God’s Own Country', 'Discover Kerala: God’s Own Country of Backwaters, Hills & Heritage', 'Kerala, God’s Own Country, beckons with serene backwaters, lush tea plantations, and pristine beaches that make it a top travel destination in India. Discover Kerala tourism at its best with authentic Ayurveda retreats, vibrant festivals, and rich culture perfect for nature lovers and family vacations.', NULL, 'Experience the Best of Kerala – Plan Your Trip Today!', 'Experience the Best of Kerala – Plan Your Dream Getaway Today!', NULL, NULL, 'Ready to Explore Kerala?', 'Contact Now', 'Get a Quote', 'images/cta_692ec5d6e8f52.jpg'),
(20, 'northeast', 'Northeast: Explore Top Destinations & Travel Tips', 'Explore the diverse beauty of the Northeast with our expertly curated tours. From historic cities and charming coastal towns to scenic mountains and vibrant cultural attractions, discover top things to do, must‑see landmarks, and unforgettable experiences in the Northeastern United States. Book your Northeast tour today and start planning your perfect getaway.', 'Northeast tours, Northeast India tours, Northeast travel, Northeast India travel, Northeast tourism, Northeast India tourism, Northeast tour packages, Northeast India tour packages, best places in Northeast India, Northeast India sightseeing, Northeast attractions, Northeast India attractions, Northeast holiday packages, Northeast India holiday packages, Northeast itinerary, Northeast India itinerary, Northeast travel guide, Northeast India travel guide, Northeast cultural tours, Northeast India cultural tours, Northeast tribal tours, Northeast India tribal tours, Northeast wildlife tours, Northeast India wildlife tours, Northeast adventure tours, Northeast India adventure tours, Northeast honeymoon packages, Northeast India honeymoon tours, Northeast family tour packages, Northeast India road trips, Northeast biking tours, Northeast motorcycle tours, Northeast trekking tours, Northeast nature tours, Northeast eco tours, Northeast photography tours, Northeast festival tours, Northeast monsoon tours', 'images/hero_692ec961496db.jpg', 'Whispers of Northeast', 'Unveiling the Mystical Charms of India’s Northeast', 'Discover the Vibrant Charm of the Northeast', 'Discover the vibrant charm of the Northeast region, where historic cities, coastal escapes, and four-season beauty come together for unforgettable travel experiences. Plan your next Northeast getaway with top destinations, family-friendly attractions, and scenic road trips perfect for nature lovers and culture seekers alike.', NULL, 'Northeast Region Market Insights', 'Northeast Region Market Insights: Trends, Opportunities, and Local Highlights. Discover Opportunities in the Northeast Region. Uncover High-Growth Potential in the Northeast Region.', NULL, NULL, 'Ready to Explore?', 'Contact us now to book your Northeast adventure.', 'Contact Now', 'images/cta_692ec9625060d.jpg'),
(21, 'spiti', 'Spiti Valley Travel Guide: Explore the Best of Spiti', 'Discover Spiti, a stunning high-altitude desert in Himachal Pradesh, India, known for its ancient monasteries, dramatic mountains, crystal-clear rivers, and authentic Tibetan culture. Explore offbeat villages, scenic road trips, trekking routes, and homestays in Spiti Valley with our expertly curated tours for adventure seekers and nature lovers.', 'Spiti tours, Spiti travel, Spiti tourism, Spiti tour packages, Spiti valley tours, Spiti holiday packages, Spiti itinerary, Spiti travel guide, best places in Spiti, Spiti sightseeing, Spiti attractions, Spiti valley trip, Spiti road trip, Spiti cultural tours, Spiti monastery tours, Spiti village tours, Spiti adventure tours, Spiti trekking tours, Spiti biking tours, Spiti photography tours, Spiti homestay tours, Spiti nature tours, Spiti Himalayan tours, Spiti winter tours, Spiti summer tours, Spiti family tour packages, Spiti group tour packages, Spiti honeymoon packages, Spiti jeep safari, Spiti camping tours, Spiti offbeat tours, Spiti budget tour packages, luxury Spiti tours, Spiti Shimla tour, Spiti Manali tour, Spiti Kinnaur tour, Spiti Chandratal tour, Spiti valley holiday, how to reach Spiti, best time to visit Spiti, Spiti trip planner, Spiti tour itinerary, Spiti local experiences, Spiti high altitude tours, Spiti road conditions, Spiti self drive tours', 'images/hero_692ed1eb2445c.jpg', 'Mystic Spiti Reverie', 'Exploring the Enchanting Valleys and Ancient Monasteries of the Himalayas', 'Mystical Spiti: Exploring the Hidden Himalayan Desert Valley', 'Explore the mystical landscapes of Spiti Valley, a high-altitude cold desert in Himachal Pradesh, famed for its ancient monasteries, crystal-clear skies, and raw Himalayan beauty. Perfect for offbeat travel lovers, Spiti offers unforgettable road trips, trekking, and culture-rich village stays in one of India’s most stunning mountain regions.', NULL, 'Why Visit?', 'Discover Spiti’s dramatic mountains, ancient monasteries, and authentic Tibetan culture. Experience offbeat villages, scenic road trips, and adventure-filled trekking routes in this high-altitude Himalayan desert.', NULL, NULL, 'Experience the Magic of Spiti – Plan Your Adventure Today!', 'Unearth Spiti’s hidden magic with tailor‑made adventures crafted just for you.', 'Contact Now', 'images/cta_692ed1eb350b9.jpg'),
(22, 'ladakh', 'Ladakh Travel Guide: Top Attractions & Tips 2025', 'Explore Ladakh with our expertly crafted tour packages featuring Leh, Nubra Valley, Pangong Lake, monasteries, high mountain passes and authentic local culture. Book your Ladakh trip for unmatched Himalayan scenery, adventure, and customizable itineraries at the best price.', 'Ladakh tours, Ladakh travel, Ladakh tourism, Ladakh tour packages, best places in Ladakh, Ladakh sightseeing, Ladakh attractions, Ladakh holiday packages, Ladakh itinerary, Ladakh travel guide, Ladakh adventure tours, Ladakh trekking tours, Ladakh bike tours, Ladakh cultural tours, Ladakh monastery tours, Ladakh photography tours, Ladakh road trip, Leh Ladakh tours, Leh Ladakh travel, Leh Ladakh tour packages, Nubra Valley tours, Pangong Lake tours, Tso Moriri tours, Ladakh family tour packages, Ladakh honeymoon packages, Ladakh group tours, Ladakh luxury tours, Ladakh budget tours, Ladakh winter tours, Ladakh snow tours, Ladakh festival tours, Ladakh Buddhist tours, Ladakh homestay tours, offbeat Ladakh tours, best time to visit Ladakh, how to reach Ladakh, Ladakh trip planner, Ladakh bike trip packages, Manali to Leh tours, Srinagar to Leh tours, Ladakh road trip packages, Ladakh jeep safari tours, Ladakh camping tours, Ladakh wildlife tours, Ladakh high altitude lakes tours, Ladakh photography trip packages', 'images/hero_692ed1f2c5bad.jpg', 'Whispers Of Ladakh', 'Whispers of Ladakh: Exploring the Enchanting Landscapes and Timeless Traditions', 'Discover Ladakh', 'Discover Ladakh, the breathtaking Himalayan region of India known for its high-altitude deserts, crystal-clear lakes, and ancient Buddhist monasteries. Plan your Ladakh tour to explore Leh, Nubra Valley, Pangong Lake, and the best adventure travel experiences in this stunning region.', NULL, 'Ladakh Diaries: Where Mountains Touch the Sky', '1. Lost in the Land of High Passes: Exploring Ladakh\n2. Ladakh Diaries: Where Mountains Touch the Sky\n3. Beyond the Himalayas: A Soulful Journey Through Ladakh\n4. Ladakh Unplugged: Silence, Stars and Stark Landscapes\n5. Chasing Sunsets in Ladakh: India’s Cold Desert Wonderland', NULL, NULL, 'Discover the Wonders of Ladakh – Plan Your Adventure Today!', 'Embark on an unforgettable journey through Ladakh’s majestic mountains, serene monasteries, and crystal-clear lakes—book your adventure today.', 'Contact Now', 'images/cta_692ed1f2d0875.jpg'),
(23, 'uttarakhand', 'Uttarakhand Tourism: Explore the Beauty of Devbhoomi', 'Explore Uttarakhand with our expertly curated tours featuring Nainital, Mussoorie, Jim Corbett, Rishikesh, Haridwar and Valley of Flowers. Discover snow-clad Himalayas, serene lakes, sacred temples, thrilling river rafting and wildlife safaris. Book your Uttarakhand tour packages with best prices, customizable itineraries and trusted local guides.', 'Uttarakhand tours, Uttarakhand travel, Uttarakhand tourism, Uttarakhand tour packages, best places in Uttarakhand, Uttarakhand sightseeing, Uttarakhand attractions, Uttarakhand holiday packages, Uttarakhand itinerary, Uttarakhand travel guide, Uttarakhand adventure tours, Uttarakhand trekking tours, Uttarakhand pilgrimage tours, Char Dham Yatra packages, Uttarakhand honeymoon packages, Uttarakhand hill station tours, Uttarakhand nature tours, Uttarakhand wildlife tours, Uttarakhand family tour packages, Uttarakhand budget tours, Uttarakhand luxury tours, Uttarakhand cultural tours, Uttarakhand spiritual tours, Uttarakhand weekend getaways, Uttarakhand group tours, Uttarakhand customized tour packages, best time to visit Uttarakhand, places to visit in Uttarakhand, top tourist places in Uttarakhand, Uttarakhand tour itinerary', 'images/hero_692ed1f3c17df.jpg', 'Whispering Uttarakhand Retreat', 'Discovering Serenity in the Sacred Valleys of Uttarakhand', 'Discover Uttarakhand: Land of Gods, Peaks & Pristine Valleys', 'Discover Uttarakhand, the “Devbhoomi” of India, where snow-clad Himalayas, sacred rivers, and serene hill stations like Nainital and Mussoorie create the perfect escape. Explore trekking in Kedarnath, wildlife safaris in Jim Corbett, and spiritual journeys to Rishikesh and Haridwar for an unforgettable Uttarakhand travel experience.', NULL, 'Explore Dev Bhoomi', 'Uttarakhand is a land of majestic mountains, sacred temples, and thrilling adventure. From the tranquil lakes of Nainital to the spiritual aura of Haridwar and Rishikesh, every corner offers a unique experience. Embark on treks, wildlife safaris, and spiritual journeys in the heart of the Himalayas.', NULL, NULL, 'Discover the Wonders of Uttarakhand – Plan Your Adventure Today!', 'Embark on an unforgettable journey through Uttarakhand’s majestic mountains, serene temples, and thrilling adventure trails—book your escape now.', 'Contact Now', 'images/cta_692ed1f3d130a.jpg'),
(24, 'bali', 'Bali Travel Guide: Best Places to Visit & Top Things to Do', 'Explore enchanting Bali with our expertly crafted tours featuring pristine beaches, lush rice terraces, ancient temples, vibrant culture, and thrilling adventures. Book your Bali tour package today for unforgettable sunsets, island-hopping, and immersive local experiences tailored to every traveler.', 'Bali tours, Bali travel, Bali tourism, Bali tour packages, best places in Bali, Bali sightseeing, Bali attractions, Bali holiday packages, Bali itinerary, Bali travel guide, Bali beach tours, Bali cultural tours, Bali temple tours, Bali adventure tours, Bali honeymoon packages, Bali family packages, Bali private tours, Bali luxury tours, Bali budget tours, Bali day tours, Bali island tours, Bali nature tours, Bali photography tours, Bali wellness retreats, Bali yoga retreats, Bali diving tours, Bali snorkeling tours, Bali surfing tours, Bali volcano tours, Bali waterfall tours, Bali village tours, Bali cycling tours, Bali trekking tours, Bali eco tours, Bali spiritual tours, Bali food tours, Bali nightlife tours, Ubud tours, Ubud sightseeing, Ubud tour packages, Ubud travel guide, Uluwatu tours, Uluwatu temple tour, Nusa Dua tours, Seminyak tours, Canggu tours, Kuta tours, Nusa Penida tours, Nusa Lembongan tours, Gili islands tours, Bali cultural experiences, authentic Bali experiences', 'images/hero_692ed1f5e984c.jpg', 'Enchanted Bali Escapes', 'Enchanted Bali Escapes: Discovering Tropical Serenity and Island Magic', 'Enchanting Escapes in Bali: Beaches, Temples, and Tropical Bliss', 'Discover the enchanting region of Bali, where lush rice terraces, sacred temples, and golden beaches create the perfect tropical escape. Explore Bali’s vibrant culture, world-class surf, and luxury resorts—ideal for Bali travel, Bali holidays, and Bali honeymoon adventures.', NULL, 'Why Visit?', 'Explore Bali’s pristine beaches, lush rice terraces, ancient temples, vibrant culture, and thrilling adventures. Experience unforgettable sunsets, island-hopping, and immersive local experiences tailored to every traveler.', NULL, NULL, 'Discover the Magic of Bali – Book Your Adventure Today!', 'Unleash your dream escape in Bali with exclusive deals—reserve your unforgettable getaway now!', 'Contact Now', 'images/cta_692ed1f603a40.jpg'),
(25, 'thailand', 'Thailand Travel Guide: Top Destinations & Tips 2025', 'Discover unforgettable tours in Thailand with our expertly crafted itineraries. Explore Bangkok’s temples, Chiang Mai’s mountains, and the tropical beaches of Phuket and Krabi. Book Thailand holiday packages, island-hopping tours, cultural experiences, and adventure activities with flexible dates and best-price deals.', 'Thailand tours, Thailand travel, Thailand tourism, Thailand tour packages, best places in Thailand, Thailand sightseeing, Thailand attractions, Thailand holiday packages, Thailand itinerary, Thailand travel guide, Thailand island tours, Thailand beach tours, Thailand cultural tours, Thailand temple tours, Thailand adventure tours, Thailand honeymoon packages, Thailand family tours, Thailand group tours, Thailand luxury tours, Thailand budget tours, Thailand city tours, Thailand food tours, Thailand nightlife tours, Thailand eco tours, Northern Thailand tours, Southern Thailand tours, Bangkok tours, Chiang Mai tours, Phuket tours, Krabi tours, Pattaya tours, Koh Samui tours, Thailand nature tours, Thailand wildlife tours, Thailand trekking tours, Thailand wellness retreats, Thailand spa tours, Thailand shopping tours, Thailand festival tours, Thailand short breaks, Thailand multi‑day tours, Thailand custom tours', 'images/hero_692ed1f730ba7.jpg', 'Eternal Thailand Dreams', 'Eternal Thailand Dreams: Exploring the Enchanting Landscapes and Timeless Traditions of the Kingdom', 'Discover Thailand: Temples, Islands, and Timeless Traditions', 'Discover the vibrant beauty of Thailand, where pristine beaches, ancient temples, and rich culture create the ultimate Southeast Asia travel experience. Plan your Thailand vacation today and explore top destinations like Bangkok, Phuket, and Chiang Mai for unforgettable adventures.', NULL, 'Why Visit?', 'Thailand offers a unique blend of stunning natural beauty, rich cultural heritage, and world-renowned hospitality. From bustling city life to tranquil islands, every traveler finds their paradise here.', NULL, NULL, 'Discover Thailand’s Wonders – Plan Your Adventure Today!', 'Discover Thailand’s Wonders – Plan Your Adventure Today!', 'Contact Now', 'images/cta_692ed1f73e420.jpg'),
(26, 'singapore', 'Singapore: Vibrant City-State | Travel, Business & Lifestyle', 'Discover unforgettable Singapore tours with top attractions, must-see landmarks, local experiences, and customizable itineraries. Book Singapore city tours, cultural walks, night safaris, and family-friendly activities with trusted guides and best-price deals.', 'Singapore tours, Singapore travel, Singapore tourism, Singapore tour packages, best places in Singapore, Singapore sightseeing, Singapore attractions, Singapore holiday packages, Singapore itinerary, Singapore travel guide, Singapore city tours, Singapore cultural tours, Singapore heritage tours, Singapore family tours, Singapore adventure tours, Singapore night tours, Singapore food tours, Singapore walking tours, Singapore private tours, Singapore group tours, Singapore luxury tours, Singapore budget tours, Singapore honeymoon packages, Singapore short break packages, Singapore weekend getaways, Singapore cruise tours, Singapore stopover packages, Singapore city break, Singapore day trips, Singapore local experiences, Singapore guided tours, Singapore customized tours', 'images/hero_692ed48f4a0d1.jpg', 'Serenade of Singapore', 'Serenade of Singapore: Exploring the City-State’s Rich Culture, Iconic Landmarks, and Modern Marvels', 'Discover the Best of Singapore: Travel, Food & Lifestyle Guide', 'Discover the vibrant fusion of tradition and innovation in Singapore, Southeast Asia’s premier travel and business hub. Explore world-class attractions, diverse food culture, and dynamic cityscapes that make Singapore a top destination for tourism, investment, and regional growth.', NULL, 'Why Visit Singapore?', 'Singapore offers a unique blend of modern marvels, rich heritage, and culinary delights. Experience iconic landmarks, lush gardens, and vibrant neighborhoods that showcase the city-state’s dynamic spirit.', NULL, NULL, 'Unlock Exclusive Opportunities in Singapore Today', 'Unlock exclusive real estate, investment, and lifestyle opportunities in Singapore—tailored for ambitious professionals ready to elevate their future today.', 'Contact Now', 'images/cta_692ed490753dd.jpg'),
(27, 'europe', 'Europe Travel Guide: Top Destinations & Tips 2025', 'Discover unforgettable tours across Europe with expertly crafted itineraries, local guides, and flexible packages. Explore iconic cities, hidden gems, and cultural highlights while enjoying stress-free travel, great value, and memorable experiences tailored to every type of traveler.', 'Europe tours, Europe travel, Europe tourism, Europe tour packages, best places in Europe, Europe sightseeing, Europe attractions, Europe holiday packages, Europe itinerary, Europe travel guide, Europe city tours, Europe cultural tours, Europe heritage tours, Europe castle tours, Europe adventure tours, Europe rail tours, Europe road trips, Europe honeymoon packages, Europe family tours, luxury Europe tours, budget Europe tours, Europe group tours, Europe private tours, Europe escorted tours, Europe backpacking trips, Europe winter tours, Europe summer holidays, Europe beach holidays, Europe city breaks, Europe food and wine tours, Europe historical tours, Europe art and museum tours, Europe nature tours, Europe cruise packages', 'images/hero_692ed6f777785.jpg', 'Whispers of Europe', 'Unveiling the Hidden Stories and Timeless Charm of Europe', 'Expanding Our European Presence: Updates and Insights', 'Discover the rich tapestry of Europe, where centuries-old history meets cutting-edge innovation across iconic cities and hidden gems alike. Explore Europe’s diverse cultures, cuisines, and landscapes—from sun-soaked Mediterranean coasts to majestic Alpine peaks—for your next unforgettable travel adventure.', NULL, 'Europe Tours', 'Discover Iconic European Destinations.', NULL, NULL, 'Discover Exclusive Opportunities in Europe Today', 'Unlock premium European markets and elevate your business with tailored, high‑value opportunities.', 'Contact Now', 'images/cta_692ed6f88c4ae.jpg'),
(28, 'vietnam', 'Vietnam Travel Guide: Top Destinations & Tips 2025', 'Discover Vietnam with our unforgettable tours through Hanoi, Halong Bay, Hoi An, Hue, Ho Chi Minh City, the Mekong Delta and more. Enjoy authentic culture, breathtaking landscapes, delicious cuisine and expert local guides. Book your Vietnam tour today for the perfect mix of adventure, history and relaxation.', 'Vietnam tours, Vietnam travel, Vietnam tourism, Vietnam tour packages, best places in Vietnam, Vietnam sightseeing, Vietnam attractions, Vietnam holiday packages, Vietnam itinerary, Vietnam travel guide, Vietnam city tours, Vietnam cultural tours, Vietnam heritage tours, Vietnam beach tours, Vietnam adventure tours, Vietnam family tours, Vietnam honeymoon tours, Vietnam budget tours, Vietnam luxury tours, Vietnam group tours, Vietnam private tours, Vietnam escorted tours, Vietnam guided tours, Vietnam day tours, Vietnam cycling tours, Vietnam trekking tours, Vietnam food tours, Vietnam street food tours, Vietnam cooking tours, Vietnam river cruises, Vietnam Mekong Delta tours, Vietnam Halong Bay cruises, North Vietnam tours, Central Vietnam tours, South Vietnam tours, Vietnam nature tours, Vietnam photography tours, Vietnam eco tours, Vietnam short breaks, Vietnam holiday deals, Vietnam custom tours, tailor made Vietnam tours, Vietnam classic tours, Vietnam highlights tours, offbeat Vietnam tours, Vietnam history tours, Vietnam war history tours, Vietnam culture and nature tours, Vietnam multi day tours, Vietnam weekend getaways', 'images/hero_692ed8699e213.jpg', 'Emerald Vietnam Reverie', 'Journey Through Timeless Landscapes and Culture', 'Discover the Magic of Vietnam', 'From lush highlands to coastal paradises, discover the vibrant beauty of Vietnam, from the emerald rice terraces of Sapa to the lantern-lit streets of Hoi An, where ancient culture meets modern charm. Explore top Vietnam travel destinations, local street food, and hidden gems for an unforgettable Southeast Asia adventure.', NULL, 'Why Visit Vietnam?', 'Experience authentic culture, breathtaking landscapes, delicious cuisine, and expert local guides. Vietnam offers a perfect blend of adventure, history, and relaxation for every traveler.', NULL, NULL, 'Discover Vietnam: Start Your Adventure Today', 'Uncover vibrant cities, lush landscapes, and rich culture—book your Vietnam adventure now.', 'Contact Now', 'images/cta_692ed869b0ea4.jpg'),
(29, 'japan', 'Japan Travel Guide: Top Destinations & Tips 2025', 'Discover unforgettable Japan tours with curated itineraries, top attractions, and authentic cultural experiences. Explore Tokyo, Kyoto, Osaka, Mt. Fuji and more with flexible packages, expert local guides, and year-round departures—perfect for first-time visitors and repeat travelers.', 'Japan tours, Japan travel, Japan tourism, Japan tour packages, best places in Japan, Japan sightseeing, Japan attractions, Japan holiday packages, Japan itinerary, Japan travel guide, Japan city tours, Japan cultural tours, Japan heritage tours, Japan temple tours, Japan adventure tours, Japan nature tours, Japan food tours, Japan cherry blossom tours, Japan autumn foliage tours, Japan ski tours, Japan onsen tours, Japan family tours, Japan honeymoon tours, Japan luxury tours, Japan budget tours, Tokyo tours, Kyoto tours, Osaka tours, Hokkaido tours, Hiroshima tours, Okinawa tours, Mount Fuji tours, Japan group tours, Japan private tours, Japan rail tours, Japan golden route tours, classic Japan tours, offbeat Japan tours, Japan festival tours, Japan cruise tours, best Japan tour packages, Japan travel deals, customized Japan tours', 'images/hero_692ed5d4c8f0a.jpg', 'Whispers Of Japan', 'Whispers Of Japan: Unveiling the Timeless Traditions and Tranquil Beauty of the Land of the Rising Sun', 'Discover Japan: Timeless Traditions, Modern Wonders', 'Discover the enchanting blend of ancient traditions and cutting-edge innovation in Japan, from serene Kyoto temples to neon-lit Tokyo streets. Plan your next Japan travel adventure to explore cherry blossoms, sushi, bullet trains, and cultural experiences that make Japan tourism truly unforgettable.', NULL, 'Why Visit?', 'Experience Japan’s unique harmony of tradition and modernity, from tranquil shrines to vibrant city life. Savor world-class cuisine, witness seasonal festivals, and immerse yourself in a culture that seamlessly blends the past and future.', NULL, NULL, 'Discover Exclusive Opportunities in Japan Today', 'Unlock premium jobs, investments, and lifestyle experiences across Japan—available now for a limited time.', 'Contact Now', 'images/cta_692ed5d62cd2a.jpg'),
(30, 'australia', 'Australia: Explore Top Destinations, Culture & Travel Tips', 'Explore unforgettable tours across Australia with expert local guides. Discover iconic cities, rugged outback, Great Barrier Reef, wildlife encounters, scenic road trips, wine regions, and hidden coastal gems. Book your Australian adventure today and enjoy flexible itineraries, small-group experiences, and guaranteed best prices.', 'Australia tours, Australia travel, Australia tourism, Australia tour packages, best places in Australia, Australia sightseeing, Australia attractions, Australia holiday packages, Australia itinerary, Australia travel guide, Australia adventure tours, Australia wildlife tours, Australia outback tours, Australia coastal tours, Australia beach holidays, Australia city tours, Australia road trip tours, Australia family tours, Australia honeymoon tours, Australia luxury tours, Australia budget tours, Australia small group tours, Australia escorted tours, Australia nature tours, Australia eco tours, Australia cultural tours, Australia food and wine tours, Australia self-drive tours, Australia camping tours, Australia cruise tours, Australia island tours, Australia Great Barrier Reef tours, Australia Sydney tours, Australia Melbourne tours, Australia Brisbane tours, Australia Gold Coast tours, Australia Tasmania tours, Australia Uluru tours, Australia Red Centre tours, Australia Kangaroo Island tours, Australia Perth tours, Australia Adelaide tours, Australia Blue Mountains tours, Australia national parks tours, Australia wildlife safaris, Australia hiking tours, Australia scenic train journeys, Australia rail tours, Australia photography tours, Australia short breaks, Australia 7 day tours, Australia 10 day tours, Australia 14 day tours', 'images/hero_692eda218b582.jpg', 'Southern Sun Reverie', 'Southern Sun Reverie: A Journey Through Golden Horizons and Coastal Dreams', 'Exploring Australia: Top Attractions, Hidden Gems, and Travel Tips', 'Discover the vibrant landscapes, unique wildlife, and rich Indigenous culture that make Australia a must‑visit destination. From the Great Barrier Reef to Uluru, explore Australia travel tips, top attractions, and hidden gems for your next Australian adventure.', NULL, 'Why Visit?', 'Australia offers iconic cities, breathtaking natural wonders, unique wildlife, and a rich blend of cultures. Experience the Great Barrier Reef, the Outback, and vibrant cities like Sydney and Melbourne.', NULL, NULL, 'Start Your Australian Adventure Today', 'Start your Australian adventure today—book now and turn your dream down under into reality.', 'Contact Now', 'images/cta_692eda22bd1d7.jpg'),
(31, 'maldives', 'Maldives: Luxury Island Getaways & Travel Guide', 'Discover the Maldives, a tropical paradise of crystal-clear lagoons, white-sand beaches and luxury overwater villas. Explore world-class diving, snorkeling with vibrant marine life, romantic honeymoons, family getaways and unforgettable island-hopping adventures in the heart of the Indian Ocean.', 'Maldives tours, Maldives travel, Maldives tourism, Maldives tour packages, best places in Maldives, Maldives sightseeing, Maldives attractions, Maldives holiday packages, Maldives itinerary, Maldives travel guide, Maldives honeymoon packages, Maldives luxury resorts, Maldives beach resorts, Maldives water villas, Maldives overwater bungalows, Maldives diving tours, Maldives snorkeling tours, Maldives island hopping, Maldives family holidays, Maldives all inclusive packages, Maldives adventure tours, Maldives cruise tours, Maldives spa retreats, Maldives romantic getaways, Maldives private island resorts, Maldives best time to visit, Maldives travel deals, Maldives vacation packages, Maldives group tours, Maldives eco tours', 'images/hero_692ed94f06a9d.jpg', 'Azure Atoll Dreams', 'Exploring the Hidden Paradise of Turquoise Lagoons and Coral Wonders', 'Tropical Escapes: Discover the Magic of the Maldives', 'Discover the Maldives, a tropical paradise of crystal-clear waters, white-sand beaches, and overwater villas perfect for luxury escapes and romantic honeymoons. Plan your dream Maldives holiday with top island resorts, world-class diving, and unforgettable sunset cruises in the Indian Ocean.', NULL, 'Why Visit?', 'The Maldives offers pristine beaches, vibrant coral reefs, and luxurious overwater villas. Enjoy world-class diving, romantic getaways, and unforgettable island-hopping adventures in the heart of the Indian Ocean.', NULL, NULL, 'Discover the Magic of the Maldives – Book Your Dream Getaway Today!', 'Escape to crystal‑clear waters and overwater villas—reserve your Maldives escape now.', 'Contact Now', 'images/cta_692ed950814a8.jpg'),
(32, 'austria', 'Austria Travel Guide: Top Attractions & Tips 2025', 'Discover unforgettable Austria tours featuring Vienna, Salzburg, the Alps, lakes, and charming villages. Explore top sights, culture, food, and nature with expert guides, flexible itineraries, and year‑round Austria vacation packages for every traveler.', 'Austria tours, Austria travel, Austria tourism, Austria tour packages, best places in Austria, Austria sightseeing, Austria attractions, Austria holiday packages, Austria itinerary, Austria travel guide, Austria vacation packages, Austria trip planning, Austria family tours, Austria honeymoon packages, Austria group tours, Austria private tours, Austria luxury tours, Austria budget tours, Austria winter tours, Austria summer tours, Austria ski tours, Austria hiking tours, Austria adventure tours, Austria cultural tours, Austria heritage tours, Austria city tours, Vienna tours, Salzburg tours, Innsbruck tours, Hallstatt tours, Tyrol tours, Austrian Alps tours, Austria lake tours, Austria Christmas market tours, Austria self drive tours, Austria escorted tours, Austria rail tours, Austria day trips, best Austria tour packages, top Austria attractions, where to go in Austria, things to do in Austria, Austria sightseeing packages, Austria customized tours, Austria Europe tours', 'images/hero_692edc2d14838.jpg', 'Whispers of Austria', 'Unveiling the Timeless Charm and Alpine Heritage of Austria', 'Discover Austria: Alpine Adventures, Imperial Heritage & Hidden Gems', 'Discover the timeless charm of Austria, where imperial cities like Vienna and Salzburg meet snow-capped Alps, crystal-clear lakes, and storybook villages. Plan your next European escape to Austria for unforgettable culture, skiing, music, and culinary delights—perfect for luxury travel, family holidays, and adventure tourism.', NULL, 'Why Visit?', 'Austria offers a unique blend of imperial history, breathtaking alpine landscapes, vibrant culture, and world-class cuisine. From the grandeur of Vienna to the serene beauty of the lakes and mountains, Austria promises unforgettable experiences year-round.', NULL, NULL, 'Entdecken Sie jetzt unsere Angebote in Österreich!', 'Jetzt exklusive Angebote in Österreich sichern!', 'Contact Now', 'images/cta_692edc2e4b08f.jpg'),
(33, 'dubai', 'Dubai: Luxury Travel, Business & Lifestyle Guide 2026', 'Discover Dubai with our expertly crafted tours showcasing iconic skyscrapers, golden deserts, luxury shopping, and rich Arabian culture. Book unforgettable Dubai city tours, desert safaris, dhow cruises, and adventure experiences with trusted local guides and flexible, budget‑friendly packages.', 'Dubai tours, Dubai travel, Dubai tourism, Dubai tour packages, best places in Dubai, Dubai sightseeing, Dubai attractions, Dubai holiday packages, Dubai itinerary, Dubai travel guide, Dubai city tours, Dubai desert tours, Dubai cultural tours, Dubai adventure tours, Dubai luxury tours, Dubai shopping tours, Dubai honeymoon packages, family tours in Dubai, Dubai city sightseeing, Dubai beach holidays, Dubai desert safari, Dubai evening desert safari, Dubai dune bashing tours, Dubai marina cruise, Dubai dhow cruise, Dubai skyline tours, Dubai modern architecture tours, Dubai theme park tours, Dubai winter sun holidays, Dubai weekend getaways, Dubai short breaks, Dubai stopover packages, Dubai vacation packages, Dubai private tours, Dubai group tours, Dubai guided tours, Dubai day trips, Dubai excursions, Dubai sightseeing packages, Dubai city break packages, Dubai city attractions, Dubai top attractions, things to do in Dubai, best time to visit Dubai, Dubai travel deals, Dubai budget tours, affordable Dubai tours, Dubai 4 days itinerary, Dubai 5 days itinerary, Dubai 7 days itinerary, Dubai festival tours, Dubai Expo tours, Dubai golf tours, Dubai yacht tours, Dubai helicopter tours, Dubai hot air balloon tours, Dubai desert camping tours, Dubai sandboarding tours, Dubai water sports tours, Dubai spa and wellness tours, Dubai culinary tours, Dubai food tours, Dubai nightlife tours, Dubai shopping holidays, Dubai mall tours, Dubai family holiday packages, Dubai kids friendly tours, Dubai beach resort packages, Dubai all inclusive packages, Dubai MICE tours, Dubai corporate tours, Dubai incentive tours, Dubai event tours, Dubai cruise stopover tours, Dubai and Abu Dhabi tour packages, Dubai multi-city tours, Dubai visa assistance tours, luxury holidays in Dubai, best Dubai tour operator, customized Dubai tour packages, tailor-made Dubai tours', 'images/hero_695a6509d4c84.jpg', 'Desert Dreams Dubai', 'Desert Dreams Dubai: Exploring the Vibrant City of Gold', 'Luxury Real Estate and Lifestyle Trends in Dubai', 'Discover dazzling Dubai, where futuristic skyscrapers meet golden deserts and pristine beaches—offering luxury, adventure, and culture in one iconic destination. Plan your next Middle East escape to Dubai and explore world-class shopping, luxury hotels, desert safaris, and unforgettable skyline views.', '{\"avg_cost\":{\"amount\":\"4000\",\"text\":\"This is the average cost\"},\"weather\":{\"temp\":\"20°C ~ 25°C\",\"text\":\"This is the average Temp\"},\"crowd\":{\"level\":\"High\",\"text\":\"This is the season time\"}}', 'Explore Dubai’s Wonders', 'Book unforgettable Dubai city tours, desert safaris, dhow cruises, and adventure experiences with trusted local guides and flexible, budget‑friendly packages.', '{\"temp\":\"20C ~ 25C\",\"population\":\"4M\",\"highlights\":\"\",\"best_season\":\"Jan to March\",\"avg_cost\":\"5000\",\"transfer\":\"Train\"}', '[{\"month\":\"January\",\"crowd\":\"Low\",\"weather\":\"This is the average Temp\",\"temp\":\"20°\",\"avail\":\"Open\",\"rec\":\"This is the average cost\"},{\"month\":\"February\",\"crowd\":\"Low\",\"weather\":\"This is the average Temp\",\"temp\":\"20°\",\"avail\":\"Open\",\"rec\":\"This is the average cost\"},{\"month\":\"March\",\"crowd\":\"Low\",\"weather\":\"This is the average Temp\",\"temp\":\"20°\",\"avail\":\"Open\",\"rec\":\"This is the average cost\"},{\"month\":\"April\",\"crowd\":\"Low\",\"weather\":\"This is the average Temp\",\"temp\":\"20°\",\"avail\":\"Open\",\"rec\":\"This is the average cost\"},{\"month\":\"May\",\"crowd\":\"Low\",\"weather\":\"This is the average Temp\",\"temp\":\"20°\",\"avail\":\"Open\",\"rec\":\"This is the average cost\"},{\"month\":\"June\",\"crowd\":\"Low\",\"weather\":\"This is the average Temp\",\"temp\":\"20°\",\"avail\":\"Open\",\"rec\":\"This is the average cost\"},{\"month\":\"July\",\"crowd\":\"Medium\",\"weather\":\"This is the average Temp\",\"temp\":\"20°\",\"avail\":\"Open\",\"rec\":\"This is the average cost\"},{\"month\":\"August\",\"crowd\":\"High\",\"weather\":\"This is the average Temp\",\"temp\":\"20°\",\"avail\":\"Open\",\"rec\":\"This is the average cost\"},{\"month\":\"September\",\"crowd\":\"High\",\"weather\":\"This is the average Temp\",\"temp\":\"20°\",\"avail\":\"Open\",\"rec\":\"This is the average cost\"},{\"month\":\"October\",\"crowd\":\"High\",\"weather\":\"This is the average Temp\",\"temp\":\"20°\",\"avail\":\"Open\",\"rec\":\"This is the average cost\"},{\"month\":\"November\",\"crowd\":\"High\",\"weather\":\"This is the average Temp\",\"temp\":\"20°\",\"avail\":\"Open\",\"rec\":\"This is the average cost\"},{\"month\":\"December\",\"crowd\":\"High\",\"weather\":\"This is the average Temp\",\"temp\":\"20°\",\"avail\":\"Open\",\"rec\":\"This is the average cost\"}]', 'Discover Opportunities in Dubai Today', 'Unlock your next big opportunity in Dubai’s thriving market today.', 'Contact Now', 'images/cta_695a650ae3160.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `region_features`
--

CREATE TABLE `region_features` (
  `id` int(11) NOT NULL,
  `region_id` int(11) DEFAULT NULL,
  `icon` varchar(50) DEFAULT NULL,
  `title` varchar(100) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `region_features`
--

INSERT INTO `region_features` (`id`, `region_id`, `icon`, `title`, `description`) VALUES
(47, 15, 'fas fa-ship', 'Houseboats', 'Stay on Dal Lake'),
(48, 15, 'fas fa-skiing', 'Skiing', 'Gulmarg slopes'),
(49, 14, 'fas fa-hiking', 'Trekking', 'Scenic mountain trails'),
(50, 14, 'fas fa-spa', 'Culture', 'Rich local heritage'),
(51, 19, 'fas fa-ship', 'Backwaters', 'Houseboat cruises'),
(52, 19, 'fas fa-leaf', 'Ayurveda', 'Wellness retreats'),
(53, 20, 'fas fa-leaf', 'Nature', 'Lush green landscapes'),
(54, 20, 'fas fa-users', 'Culture', 'Tribal heritage'),
(65, 21, 'fas fa-om', 'Monasteries', 'Ancient Buddhist sites'),
(66, 21, 'fas fa-road', 'Road Trips', 'Scenic mountain drives'),
(67, 22, 'fas fa-om', 'Monasteries', 'Ancient Buddhist sites'),
(68, 22, 'fas fa-water', 'Lakes', 'Crystal-clear waters'),
(69, 23, 'fas fa-mountain', 'Himalayas', 'Snowy peaks & treks'),
(70, 23, 'fas fa-om', 'Spiritual', 'Sacred temples'),
(71, 24, 'fas fa-umbrella-beach', 'Beaches', 'Golden sands, surf'),
(72, 24, 'fas fa-spa', 'Culture', 'Temples & rituals'),
(73, 25, 'fas fa-umbrella-beach', 'Beaches', 'Tropical island escapes'),
(74, 25, 'fas fa-place-of-worship', 'Temples', 'Sacred cultural sites'),
(89, 26, 'fas fa-city', 'Cityscape', 'Skyline views'),
(90, 26, 'fas fa-utensils', 'Cuisine', 'Hawker delights'),
(91, 29, 'fas fa-fan', 'Culture', 'Timeless traditions'),
(92, 29, 'fas fa-utensils', 'Cuisine', 'World-class sushi'),
(93, 27, 'fas fa-globe-europe', 'Culture', 'Diverse traditions'),
(94, 27, 'fas fa-monument', 'Landmarks', 'Iconic sights'),
(97, 28, 'fas fa-utensils', 'Cuisine', 'Delicious street food'),
(98, 28, 'fas fa-monument', 'Heritage', 'Ancient towns'),
(99, 31, 'fas fa-umbrella-beach', 'Beaches', 'Powder-white sands'),
(100, 31, 'fas fa-water', 'Diving', 'Vibrant coral reefs'),
(101, 30, 'fas fa-paw', 'Wildlife', 'Unique animal encounters'),
(102, 30, 'fas fa-mountain', 'Outback', 'Rugged landscapes'),
(103, 32, 'fas fa-mountain', 'Alps', 'Scenic mountain views'),
(104, 32, 'fas fa-university', 'Culture', 'Imperial heritage sites'),
(107, 17, 'fas fa-landmark', 'Forts', 'Majestic fortresses'),
(108, 17, 'fas fa-umbrella-beach', 'Safaris', 'Desert adventures'),
(121, 33, 'fas fa-city', 'Skyscrapers', 'Iconic city views'),
(122, 33, 'fas fa-umbrella-beach', 'Desert', 'Golden sand dunes');

-- --------------------------------------------------------

--
-- Table structure for table `region_sections`
--

CREATE TABLE `region_sections` (
  `id` int(11) NOT NULL,
  `region_id` int(11) DEFAULT NULL,
  `section_key` varchar(50) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `subtitle` varchar(255) DEFAULT NULL,
  `bg_image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `region_sections`
--

INSERT INTO `region_sections` (`id`, `region_id`, `section_key`, `title`, `subtitle`, `bg_image`) VALUES
(12, 17, 'Rajasthan Tours', 'Rajasthan Tours', 'Explore Rajasthan.', 'images/sec_692edde9cac79.jpg'),
(17, 15, 'kashmir-tours', 'Kashmir Tours', 'Explore Haven on Eath', 'images/sec_692df4482b4ee.jpg'),
(18, 14, 'himachal-tours', 'Himachal Tours', 'The mountains are calling, and I must Go.', 'images/sec_692eaebe0e66c.jpg'),
(19, 19, 'kerala-tours', 'Kerala Tours', 'Explore God\'s Own Country.', 'images/sec_692ec5d7e560f.jpg'),
(20, 20, 'northeast-tours', 'North East Tours', 'Explore 7 Sisters of India.', 'images/sec_692ec96374d0a.jpg'),
(21, 21, 'spiti-tours', 'Spiti Tours', 'Step into the Land of Adventure.', 'images/sec_692ed1eb416b5.jpg'),
(22, 22, 'ladakh-tours', 'Ladakh Tours', 'Explore the Land of Passes.', 'images/sec_692ed1f2ddfdf.jpg'),
(23, 23, 'uttarakhand-tours', 'Uttarakhand Tours', 'Explore Dev Bhoomi', 'images/sec_692ed1f3e011b.jpg'),
(24, 24, 'bali-tours', 'Bali Tours', 'Island dreams come true in Bali.', 'images/sec_692ed1f614954.jpg'),
(25, 25, 'thailand-tours', 'Thailand Tours', 'Let the fun Began.', 'images/sec_692ed1f74cc77.jpg'),
(26, 26, 'Singapore-tours', 'Singapore Tours', 'Discover Vibrant City Adventures', 'images/sec_692ed49179a1a.jpg'),
(27, 27, 'Europe-tours', 'Europe Tours', 'Discover Iconic European Destinations.', 'images/sec_692ed6f991f25.jpg'),
(28, 28, 'Vietnam-tours', 'Vietnam Tours', 'Explore Vietnam’s Top Destinations.', 'images/sec_692ed869bd406.jpg'),
(29, 29, 'Japan-tours', 'Japan Tours', 'Discover Japan’s Hidden Gems.', 'images/sec_692ed5d74023e.jpg'),
(30, 30, 'Australia-tours', 'Australia Tours', 'Explore Australia’s Top Destinations.', 'images/sec_692eda23bda54.jpg'),
(31, 31, 'Maldives-tours', 'Maldives Tours', 'Discover Paradise Island Escapes.', 'images/sec_692ed9518fbc6.jpg'),
(32, 32, 'Austria-tours', 'Austria Tours', 'Discover Austria’s Hidden Gems.', 'images/sec_692edc2f82d81.jpg'),
(33, 33, 'Dubai Tours', 'Dubai Tours', 'Explore Dubai’s Wonders.', 'images/sec_695a650be5228.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `teams`
--

CREATE TABLE `teams` (
  `id` int(11) NOT NULL,
  `employee_code` varchar(50) DEFAULT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `photo_url` varchar(255) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `joining_date` date DEFAULT NULL,
  `department` varchar(100) DEFAULT NULL,
  `designation` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `teams`
--

INSERT INTO `teams` (`id`, `employee_code`, `name`, `email`, `password`, `photo_url`, `address`, `joining_date`, `department`, `designation`, `created_at`) VALUES
(1, 'EMP001', 'Nandkishor', 'admin@tourishq.com', '$2y$10$B8DHDiMDNI5CsLyheU1Dz.gDu8HqxRyf4hJYde.eUv1iPObKSBJei', '../uploads/profile/user_69752cd202bf9.jpg', '', NULL, 'Management', 'Administrator', '2026-01-24 19:42:13');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `activities`
--
ALTER TABLE `activities`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `blogs`
--
ALTER TABLE `blogs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `company_profile`
--
ALTER TABLE `company_profile`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `hotels`
--
ALTER TABLE `hotels`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_hotels_search` (`name`,`location`),
  ADD KEY `idx_hotels_region` (`region_id`),
  ADD KEY `idx_hotels_rating` (`rating`);

--
-- Indexes for table `hotel_rooms`
--
ALTER TABLE `hotel_rooms`
  ADD PRIMARY KEY (`id`),
  ADD KEY `hotel_id` (`hotel_id`);

--
-- Indexes for table `leads`
--
ALTER TABLE `leads`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_leads_search` (`first_name`,`last_name`,`enquiry_id`),
  ADD KEY `idx_leads_filters` (`region_id`,`package_id`,`stage`,`status`);

--
-- Indexes for table `packages`
--
ALTER TABLE `packages`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `product_code` (`product_code`),
  ADD KEY `idx_packages_search` (`title`,`product_code`,`location`),
  ADD KEY `idx_packages_section` (`section_id`);

--
-- Indexes for table `package_faq`
--
ALTER TABLE `package_faq`
  ADD PRIMARY KEY (`id`),
  ADD KEY `package_id` (`package_id`);

--
-- Indexes for table `package_highlights`
--
ALTER TABLE `package_highlights`
  ADD PRIMARY KEY (`id`),
  ADD KEY `package_id` (`package_id`);

--
-- Indexes for table `package_images`
--
ALTER TABLE `package_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `package_id` (`package_id`);

--
-- Indexes for table `package_inclusions`
--
ALTER TABLE `package_inclusions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `package_id` (`package_id`);

--
-- Indexes for table `package_itinerary`
--
ALTER TABLE `package_itinerary`
  ADD PRIMARY KEY (`id`),
  ADD KEY `package_id` (`package_id`);

--
-- Indexes for table `package_offers`
--
ALTER TABLE `package_offers`
  ADD PRIMARY KEY (`id`),
  ADD KEY `package_id` (`package_id`);

--
-- Indexes for table `regions`
--
ALTER TABLE `regions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`),
  ADD KEY `idx_regions_slug` (`slug`);

--
-- Indexes for table `region_features`
--
ALTER TABLE `region_features`
  ADD PRIMARY KEY (`id`),
  ADD KEY `region_id` (`region_id`);

--
-- Indexes for table `region_sections`
--
ALTER TABLE `region_sections`
  ADD PRIMARY KEY (`id`),
  ADD KEY `region_id` (`region_id`);

--
-- Indexes for table `teams`
--
ALTER TABLE `teams`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `activities`
--
ALTER TABLE `activities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `blogs`
--
ALTER TABLE `blogs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `company_profile`
--
ALTER TABLE `company_profile`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `hotels`
--
ALTER TABLE `hotels`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `hotel_rooms`
--
ALTER TABLE `hotel_rooms`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `leads`
--
ALTER TABLE `leads`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `packages`
--
ALTER TABLE `packages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `package_faq`
--
ALTER TABLE `package_faq`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=78;

--
-- AUTO_INCREMENT for table `package_highlights`
--
ALTER TABLE `package_highlights`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=183;

--
-- AUTO_INCREMENT for table `package_images`
--
ALTER TABLE `package_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=193;

--
-- AUTO_INCREMENT for table `package_inclusions`
--
ALTER TABLE `package_inclusions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=824;

--
-- AUTO_INCREMENT for table `package_itinerary`
--
ALTER TABLE `package_itinerary`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=216;

--
-- AUTO_INCREMENT for table `package_offers`
--
ALTER TABLE `package_offers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=109;

--
-- AUTO_INCREMENT for table `regions`
--
ALTER TABLE `regions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `region_features`
--
ALTER TABLE `region_features`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=123;

--
-- AUTO_INCREMENT for table `region_sections`
--
ALTER TABLE `region_sections`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `teams`
--
ALTER TABLE `teams`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `hotel_rooms`
--
ALTER TABLE `hotel_rooms`
  ADD CONSTRAINT `hotel_rooms_ibfk_1` FOREIGN KEY (`hotel_id`) REFERENCES `hotels` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `packages`
--
ALTER TABLE `packages`
  ADD CONSTRAINT `packages_ibfk_1` FOREIGN KEY (`section_id`) REFERENCES `region_sections` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `package_faq`
--
ALTER TABLE `package_faq`
  ADD CONSTRAINT `package_faq_ibfk_1` FOREIGN KEY (`package_id`) REFERENCES `packages` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `package_highlights`
--
ALTER TABLE `package_highlights`
  ADD CONSTRAINT `package_highlights_ibfk_1` FOREIGN KEY (`package_id`) REFERENCES `packages` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `package_images`
--
ALTER TABLE `package_images`
  ADD CONSTRAINT `package_images_ibfk_1` FOREIGN KEY (`package_id`) REFERENCES `packages` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `package_inclusions`
--
ALTER TABLE `package_inclusions`
  ADD CONSTRAINT `package_inclusions_ibfk_1` FOREIGN KEY (`package_id`) REFERENCES `packages` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `package_itinerary`
--
ALTER TABLE `package_itinerary`
  ADD CONSTRAINT `package_itinerary_ibfk_1` FOREIGN KEY (`package_id`) REFERENCES `packages` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `package_offers`
--
ALTER TABLE `package_offers`
  ADD CONSTRAINT `package_offers_ibfk_1` FOREIGN KEY (`package_id`) REFERENCES `packages` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `region_features`
--
ALTER TABLE `region_features`
  ADD CONSTRAINT `region_features_ibfk_1` FOREIGN KEY (`region_id`) REFERENCES `regions` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `region_sections`
--
ALTER TABLE `region_sections`
  ADD CONSTRAINT `region_sections_ibfk_1` FOREIGN KEY (`region_id`) REFERENCES `regions` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
