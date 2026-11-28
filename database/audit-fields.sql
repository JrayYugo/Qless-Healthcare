USE `qless_db`;

ALTER TABLE `appointment`
  ADD COLUMN `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  ADD COLUMN `UpdatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6),
  ADD COLUMN `IsDeleted` tinyint(1) NOT NULL DEFAULT 0,
  ADD COLUMN `CreatedBy` int(11) DEFAULT NULL;

ALTER TABLE `patient`
  ADD COLUMN `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  ADD COLUMN `UpdatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6),
  ADD COLUMN `IsDeleted` tinyint(1) NOT NULL DEFAULT 0,
  ADD COLUMN `CreatedBy` int(11) DEFAULT NULL;

ALTER TABLE `staff`
  ADD COLUMN `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  ADD COLUMN `UpdatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6),
  ADD COLUMN `IsDeleted` tinyint(1) NOT NULL DEFAULT 0,
  ADD COLUMN `CreatedBy` int(11) DEFAULT NULL;

ALTER TABLE `doctor`
  ADD COLUMN `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  ADD COLUMN `UpdatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6),
  ADD COLUMN `IsDeleted` tinyint(1) NOT NULL DEFAULT 0,
  ADD COLUMN `CreatedBy` int(11) DEFAULT NULL;

ALTER TABLE `doctorschedule`
  ADD COLUMN `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  ADD COLUMN `UpdatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6),
  ADD COLUMN `IsDeleted` tinyint(1) NOT NULL DEFAULT 0,
  ADD COLUMN `CreatedBy` int(11) DEFAULT NULL;

ALTER TABLE `queue`
  ADD COLUMN `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  ADD COLUMN `UpdatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6),
  ADD COLUMN `IsDeleted` tinyint(1) NOT NULL DEFAULT 0,
  ADD COLUMN `CreatedBy` int(11) DEFAULT NULL;

ALTER TABLE `notification`
  ADD COLUMN `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  ADD COLUMN `UpdatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6),
  ADD COLUMN `IsDeleted` tinyint(1) NOT NULL DEFAULT 0,
  ADD COLUMN `CreatedBy` int(11) DEFAULT NULL;
