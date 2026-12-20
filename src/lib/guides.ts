import { vccProducts } from "./products";

export interface Guide {
  slug: string;
  topic: "Comparison" | "Billing" | "Account access";
  title: string;
  description: string;
  published: string;
  products: string[];
  sections: { heading: string; text: string }[];
  sources: [string, string][];
}

export const guides: Guide[] = [
  {
    slug: "aws-vs-azure-vs-google-cloud",
    topic: "Comparison",
    title: "AWS vs Azure vs Google Cloud",
    description: "Compare the cost of account access, trial eligibility and the quotas that matter for a first deployment.",
    published: "2026-12-20",
    products: ["cloud-aws", "cloud-azure", "cloud-google-cloud"],
    sections: [
      { heading: "Start with the workload", text: "For a small web app, compare the same number of running hours, CPU cores, memory, disk space and outbound traffic in each region. For an AI project, check the exact model, accelerator and request quota first. The lowest account price can still leave you without the capacity you need." },
      { heading: "AWS for a known compute requirement", text: "The AWS listing separates vCPU tiers from Bedrock request rates. Two instances with four vCPUs each need eight available vCPUs in the relevant quota group. A Bedrock rate describes requests over time. Neither figure pays for usage. Check the region and service limits before selecting a tier." },
      { heading: "Azure for a trial or a paid subscription", text: "The Azure listing separates the trial from pay-as-you-go billing. Microsoft ties its introductory offer to eligibility and a time window measured from signup. For a long-running project, estimate the first paid month including disks and backups. Ask who can authorize an upgrade." },
      { heading: "Google Cloud for a project with specific services", text: "Check the billing account linked to your project and the permissions needed to create resources. A trial can restrict available hardware and services. Verify any GPU or Vertex AI requirement independently of an advertised credit amount." },
      { heading: "Compare a month of real usage", text: "For a lab that runs eight hours on each of 20 workdays, quote 160 compute hours. For a service running around the clock over 30 days, quote 720. Add storage for the whole month if disks persist between sessions. Compare both totals before deducting any eligible credit." },
    ],
    sources: [["AWS EC2 pricing", "https://aws.amazon.com/ec2/pricing/"], ["Microsoft Azure offer terms", "https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0017g/"], ["Google Cloud trial restrictions", "https://docs.cloud.google.com/free/docs/free-cloud-features"]],
  },
  {
    slug: "digitalocean-vs-vultr-vs-hetzner",
    topic: "Comparison",
    title: "DigitalOcean vs Vultr vs Hetzner for VPS hosting",
    description: "Choose a VPS provider by server count, region, bandwidth and the extra capacity needed during a migration.",
    published: "2026-12-20",
    products: ["cloud-digitalocean", "cloud-vultr", "cloud-hetzner"],
    sections: [
      { heading: "Count peak servers first", text: "A site with an application server, a database and a staging server uses three slots. Replacing both production servers before retiring the originals brings the peak to five. Plan for that overlap, even if it lasts for only one afternoon." },
      { heading: "DigitalOcean and Droplet limits", text: "The two shop options specify three or ten Droplets. The smaller allowance fits the normal three-server example but leaves no spare slot for a replacement. The larger one has room for five on paper. Confirm the actual team limit, region and sizes available in the control panel." },
      { heading: "Vultr and location choice", text: "For a public website, test latency from the places your visitors live. Compare a general compute instance with the disk and backup requirements of your application. If you also need a GPU, request a separate availability check for that location. The shop listing does not reserve hardware." },
      { heading: "Hetzner and the cost of traffic", text: "Compare included transfer, outbound overage rates and backup pricing in the selected region. Ask what the numbers on the account listing count before treating them as server slots. Obtain pricing for the exact server class you intend to run." },
      { heading: "Make a like-for-like quote", text: "Use the same example for all three providers. Price two always-on machines, a 100 GB backup and one terabyte of outbound traffic. Add a temporary third machine for recovery tests. Include applicable taxes and a monthly figure for any storage that survives server deletion." },
    ],
    sources: [["DigitalOcean Droplets", "https://docs.digitalocean.com/products/droplets/"], ["Vultr Cloud Compute", "https://docs.vultr.com/product-overviews/cloud-compute"], ["Hetzner Cloud plans", "https://www.hetzner.com/cloud/"]],
  },
  {
    slug: "civo-vs-scaleway-kubernetes",
    topic: "Comparison",
    title: "Civo vs Scaleway for Kubernetes",
    description: "Estimate worker nodes, storage and network costs for a managed cluster and check team permissions before deployment.",
    published: "2026-12-20",
    products: ["cloud-civo", "cloud-scaleway"],
    sections: [
      { heading: "When a cluster makes sense", text: "If a single web app fits comfortably on one virtual machine, price that first. Managed Kubernetes becomes worth comparing when the team needs rolling deployments, separate services or a shared way to manage workloads." },
      { heading: "What to check with Civo", text: "Choose the region and worker size for your application. Confirm the supported Kubernetes version, what happens during upgrades and how persistent volumes are billed. A Civo account alone does not allocate nodes." },
      { heading: "What to check with Scaleway", text: "For Kubernetes Kapsule, map the cluster to the correct Organization and project. Check who can administer the cluster and who can view invoices. Confirm availability of block storage, load balancers and any required GPU type in the intended location." },
      { heading: "Price the same cluster twice", text: "Three workers running for 30 days consume 2,160 worker-hours. If you add a fourth worker for two hours each day, allow another 60. Ask each provider for the price of 2,220 worker-hours, one load balancer, the control plane and your persistent storage. Compare restore procedures alongside cost." },
    ],
    sources: [["Civo Managed Kubernetes", "https://www.civo.com/kubernetes"], ["Scaleway Kubernetes Kapsule", "https://www.scaleway.com/en/kubernetes-kapsule/"]],
  },
  {
    slug: "aws-promotional-credits",
    topic: "Billing",
    title: "How AWS Promotional Credits work",
    description: "Learn how grant eligibility, excluded charges and expiration affect the credit you can actually use.",
    published: "2026-12-20",
    products: ["cloud-aws-credits", "cloud-aws"],
    sections: [
      { heading: "Can I buy AWS Promotional Credit?", text: "AWS prohibits selling promotional credit and voids credit sold for money or other compensation. Authorized sharing within an AWS Organization is a separate arrangement. An account screenshot or checkout receipt cannot establish eligibility." },
      { heading: "Read the award details", text: "Find the program that issued the grant, the eligible AWS account, the expiration date and the remaining balance. Check covered services against your planned bill. For example, AWS generally excludes domain registration, training and certain upfront charges unless it authorizes an exception." },
      { heading: "Calculate a realistic offset", text: "Suppose a valid grant has $1,000 remaining and two full months left. You expect $300 of eligible compute and $80 of excluded charges per month. The grant could cover $600 across those months. You would still pay $160 in excluded charges, and $400 would remain unused at expiry if nothing else qualified." },
      { heading: "Apply through the issuing program", text: "For a startup, check AWS Activate requirements and apply with the account that will run your workloads. If a provider affiliation is required, confirm it with that organization. Keep your budget viable even if no grant is approved." },
    ],
    sources: [["AWS Promotional Credit terms", "https://aws.amazon.com/awscredits/"], ["AWS Activate", "https://aws.amazon.com/startups/credits/"]],
  },
  {
    slug: "virtual-card-fees",
    topic: "Billing",
    title: "How to calculate virtual card fees",
    description: "Use the fee calculator to compare all eight loaded balances and see how much of an order is available to spend.",
    published: "2026-12-20",
    products: vccProducts.map(p => p.id),
    sections: [
      { heading: "Separate the balance from the total", text: "Add the creation fee and service fee to the loaded balance to find the shop price. Only the loaded amount is available for merchant charges. Use the calculator to see how those amounts change across the catalog." },
      { heading: "Check the final invoice", text: "A $99 software invoice plus $6 in tax requires $105. A $100 card would fall short, even if you paid more than $105 to order it. Check currency conversion, temporary holds and transaction limits before choosing a balance." },
      { heading: "One card or two?", text: "Compare the order total for a larger balance with two smaller cards carrying the same combined funds. Each separate card has its own fees. Ask whether the merchant accepts split payments before relying on two balances for one invoice." },
      { heading: "Allow for renewals and refunds", text: "Confirm that the merchant supports recurring charges on prepaid virtual cards. Ask support about reload timing and fees before a renewal. Read the refund policy carefully because merchant restrictions and customer-side failures have different consequences." },
    ],
    sources: [["DotCloudShop refund policy", "/refund_returns/"], ["Card support", "/contact-us/"]],
  },
  {
    slug: "cloud-account-ownership",
    topic: "Account access",
    title: "Cloud account ownership and transfer restrictions",
    description: "Check assignment rights, recovery access, invoices and provider consent before paying for a cloud account.",
    published: "2026-12-20",
    products: ["cloud-aws", "cloud-scaleway", "cloud-atlantic-cloud", "cloud-amazon-seller"],
    sections: [
      { heading: "Who is the account holder?", text: "A working login shows that access is possible. It does not establish ownership of the service contract. Identify the legal customer, the billing contact and the person who can recover the account. If you only need access for a teammate, ask the administrator about a role with limited permissions." },
      { heading: "Check the provider’s rules first", text: "AWS publishes assignment requirements that depend on the account and parties involved. Ask the provider which rules apply to your case. If the arrangement needs written consent, obtain that consent before ordering. If the provider disallows it, register directly." },
      { heading: "Treat marketplaces separately", text: "Amazon Seller Central has different rules from AWS. Amazon’s US guidance says seller accounts generally cannot be transferred and a new business owner must establish a new account. A listing cannot confer someone else’s identity, approvals or reviews." },
      { heading: "Before a permitted handover", text: "Confirm outstanding charges, active resources, application data and responsibility for future invoices. Agree on recovery and access controls through the provider’s official process. Never send passwords, payment details, API keys or one-time codes in a support message." },
      { heading: "Understand the shop warranty", text: "The standard cloud policy requires you to log in within 30 minutes of delivery and report login problems promptly. It excludes later suspensions after successful login. Confirm any listing-specific replacement terms in writing before payment." },
    ],
    sources: [["AWS account assignment requirements", "https://aws.amazon.com/legal/aws-account-assignment-requirements/"], ["Amazon US seller transfers", "https://sellercentral.amazon.com/help/hub/reference/external/G200506000?locale=articles"], ["Shop warranty", "/refund_returns/"]],
  },
];

export function guideFor(id: string) {
  return guides.find(g => g.products.includes(id)) ?? guides.find(g => g.topic === "Account access")!;
}
