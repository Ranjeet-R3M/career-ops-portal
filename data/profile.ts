export const profile = {
  name: "Ranjeet Sateli",
  headline:
    "Azure Engineer | Hybrid Infrastructure | Windows Server | Entra ID | Azure Virtual Desktop | AZ-104 | AZ-140",
  location: "Calgary, AB",
  email: "sateli.ranjeet@gmail.com",
  phone: "+1 587-226-1797",
  linkedin: "LinkedIn",
  github: "GitHub",
  summary:
    "Azure Engineer and Hybrid Infrastructure Specialist with 10+ years of IT experience, including 7+ years delivering Azure cloud operations, migrations, automation, security, and production stabilization across energy, MSP, and regulated enterprise environments. Hands-on across Azure IaaS/PaaS, Entra ID, Azure Virtual Desktop, Active Directory, hybrid networking, Windows Server, VMware/Hyper-V, backup/DR, Azure Site Recovery, Azure Landing Zones, cost management, monitoring, and Tier-3 incident recovery. Proven impact across 1,900+ secured servers, 480+ AVD users, 45 TB cloud storage migration, and large-scale Azure migration programs.",
  targetRoles: [
    "Azure Engineer",
    "Azure Administrator",
    "Cloud Infrastructure Engineer",
    "Hybrid Infrastructure Specialist",
    "Azure Virtual Desktop Administrator",
    "Cloud Operations Engineer",
  ],
  skills: [
    "Microsoft Azure",
    "Azure IaaS",
    "Azure PaaS",
    "Azure Virtual Desktop",
    "Entra ID",
    "Entra Connect",
    "Active Directory",
    "Windows Server",
    "Azure Networking",
    "Azure Landing Zones",
    "Azure Site Recovery",
    "Terraform",
    "Bicep",
    "Ansible",
    "PowerShell",
    "Azure Monitor",
    "Log Analytics",
    "Azure Policy",
    "RBAC",
    "MFA",
    "Conditional Access",
    "Microsoft Defender for Cloud",
    "VMware",
    "Hyper-V",
    "Backup and Disaster Recovery",
    "ServiceNow",
    "ITIL Change Management",
  ],
  achievements: [
    "Delivered Azure migration projects across energy, MSP, and regulated enterprise environments.",
    "Supported and stabilized 25+ Azure subscriptions and 300+ resource groups.",
    "Migrated 486 users from Citrix to Azure Virtual Desktop with zero rollback.",
    "Secured approximately 1,945 servers with Microsoft Defender rollout.",
    "Migrated 45 TB of on-premises file shares into Azure while preserving access controls.",
    "Reduced P1/P2 incident MTTR from 5 hours to 3 hours through RCA and prevention follow-through.",
  ],
  projects: [
    {
      name: "Azure Infrastructure Migration",
      company: "Suncor Energy",
      detail:
        "Delivered MRMS, Aquarius, and ArcGIS workload migrations with Dev/UAT/Prod environments, Application Gateway, VNet design, routing, Azure Policy, and production stabilization.",
    },
    {
      name: "Azure Virtual Desktop Deployment",
      company: "Inter Pipeline Ltd",
      detail:
        "Implemented AVD host pools, session hosts, FSLogix profiles, application groups, and AD group alignment for enterprise users.",
    },
    {
      name: "Identity & Security Modernization",
      company: "Inter Pipeline Ltd",
      detail:
        "Delivered Entra Connect upgrades, RBAC access redesign, and Microsoft Defender rollout across enterprise infrastructure.",
    },
    {
      name: "On-Premises to Azure Migration",
      company: "Alberta Energy Regulator (AER)",
      detail:
        "Led the migration of on-premises workloads to Azure and helped design the Azure landing zone by organizing management groups and subscriptions.",
    },
  ],  experience: [
    {
      title: "Azure Cloud & Infrastructure Consultant",
      company: "Long View Systems",
      location: "Calgary, AB",
      dates: "Jan 2023 – Jan 2026",
      summary:
        "Delivered and stabilized Azure environments in a Managed Service Provider setting across hybrid networking, identity, monitoring, automation, and VDI platforms including Azure Virtual Desktop and VMware Horizon.",
      bullets: [
        "Resolved 50 P1/P2 incidents as escalation engineer, reducing MTTR from 5 hours to 3 hours through RCA and prevention follow-through.",
        "Engineered Azure Virtual Desktop end-to-end across 18 session host pools, 483 users, FSLogix, application groups, AD groups, and GPO alignment.",
        "Standardized deployment pipelines with Terraform, Ansible, and Azure Automation, reducing deployment time by approximately 50%.",
        "Supported 25+ subscriptions and 300+ resource groups while producing 25+ runbooks and Transition-to-Operations SOPs.",
      ],
    },
    {
      title: "Azure Solution Design Consultant",
      company: "Suncor Energy",
      location: "Calgary, AB",
      dates: "Jun 2024 – Aug 2025",
      summary:
        "Supported Suncor’s Cloud Solution Design function across a hybrid Azure and on-prem VMware estate aligned to enterprise architecture and production workload standards.",
      bullets: [
        "Coordinated cloud intake through ServiceNow and gathered requirements from business stakeholders.",
        "Built Azure IaaS components including VMs, storage, privileged accounts, and DevOps workspaces using Terraform, Bicep, and Ansible.",
        "Reduced standing intake backlog to zero within the first two months and sustained improved delivery throughput.",
        "Delivered ArcGIS, MRMS, and Aquarius projects into production with Dev/UAT/Prod environments, Application Gateways, VNet design, routing, and Azure Policy.",
      ],
    },
    {
      title: "Sr. Systems Administrator / Cloud Specialist",
      company: "Inter Pipeline Ltd",
      location: "Calgary, AB",
      dates: "Jul 2021 – Dec 2022",
      summary:
        "Combined enterprise systems administration with cloud specialist responsibilities during Inter Pipeline’s major Azure modernization program.",
      bullets: [
        "Migrated 486 users from Citrix to Azure Virtual Desktop with zero rollback inside planned change windows.",
        "Upgraded endpoint security from Kaspersky to Microsoft Defender across approximately 1,945 servers with zero production downtime.",
        "Modernized Entra Connect and supported identity modernization across hybrid infrastructure.",
        "Migrated 45 TB of on-premises file shares into Azure while preserving permissions, access controls, and operational continuity.",
      ],
    },
    {
      title: "Cloud Infrastructure Analyst / Server & Storage Analyst",
      company: "Alberta Energy Regulator",
      location: "Calgary, AB",
      dates: "Oct 2012 – Jun 2021",
      summary:
        "Managed server, storage, virtualization, backup, disaster recovery, and cloud infrastructure operations across a regulated enterprise environment.",
      bullets: [
        "Spearheaded on-premises-to-Azure migration work and contributed to Azure Landing Zone design including management group and subscription structure.",
        "Supported a 1,500+ server estate across 9 sites using VMware vSphere, Hyper-V, Windows Server, and enterprise storage platforms.",
        "Maintained 25 TB of storage and executed infrastructure refresh and migration activities with zero unplanned production outages.",
        "Operated backup and disaster recovery processes with RPO of 0–14 minutes and RTO of 5–60 minutes to support audit and regulator requirements.",
      ],
    },
  ],  education: [
    {
      school: "Southern Alberta Institute of Technology",
      program: "Technology Infrastructure Management",
    },
    {
      school: "Nizam College, Osmania University",
      program: "Bachelor of Arts – Social Sciences",
    },
  ],
  certifications: [
    "Microsoft Certified: Azure Administrator Associate — AZ-104",
    "Microsoft Certified: Azure Virtual Desktop Specialty — AZ-140",
    "Microsoft Certified: Azure Fundamentals — AZ-900",
    "VMware Certified Professional — VCP6-DCV",
    "ITIL v3 Foundation",
  ],
};