import Card from "@/components/Card";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="">
      <Navbar></Navbar>
      <div className="flex justify-center items-center mt-[-20px]">
        <h1 data-aos="fade-down" className="font-bold tracking-wide text-[180px] text-neutral-200">Pricing</h1>
      </div>
      <div data-aos="fade-up" className="flex justify-center items-center gap-5 mt-[-120px]">
        <Card
          planLabel="Free Plan"
          title="Free"
          buttonText="Get Started"
          features={[
            "Send up to 2 transfers per month",
            "Basic transaction history",
            "Email support",
            "Limited currency support (USD, EUR, GBP)",
            "Basic security features",
          ]}
        />
        <Card
          planLabel="Standard Plan"
          title="$9.99/m"
          buttonText="Get Started"
          buttonClassName="shadow-[0px_8px_20px_1px_rgba(255,255,255,0.10)] bg-white text-neutral-900 border border-white/20 rounded-full"
          features={[
            "Unlimited transfers",
            "Transaction history with export options",
            "Priority email support",
            "Expanded currency support",
            "Advanced security features",
          ]}
        />
        <Card
          planLabel="Ultimate Plan"
          title="$19.99/m"
          buttonText="Get Started"
          features={[
            "Unlimited transfers with priority processing",
            "Comprehensive transaction analytics",
            "24/7 priority support",
            "Full currency support",
            "Enhanced security features",
          ]}
        />
      </div>
    </div>
  );
}
