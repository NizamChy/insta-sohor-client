import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/features/auth/useAuth";

interface InfoCardProps {
  title: string;
  author: string;
  to: string;
  linkLabel: string;
  children: ReactNode;
}

const InfoCard = ({ title, author, to, linkLabel, children }: InfoCardProps) => (
  <Card className="flex flex-col gap-4 p-5">
    <h3 className="text-xl font-bold">{title}</h3>
    <p className="text-muted-foreground">{children}</p>
    <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <Avatar className="h-8 w-8" />
        <span className="font-medium">{author}</span>
      </div>
      <Link to={to} className="font-medium text-pink-700 hover:underline">
        {linkLabel} &rarr;
      </Link>
    </div>
  </Card>
);

export const CommunityCards = () => {
  const { user } = useAuth();

  return (
    <section className="my-10">
      <h2 className="section-title">Our Community</h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <InfoCard
          title="Give us your feedback"
          author="Nizam Chowdhury"
          to={user ? "/allblogs" : "/login"}
          linkLabel="Let's connect"
        >
          We are committed to continually enhancing our app&apos;s features, security, and user experience to
          ensure that InstaSohor remains a safe and enjoyable space for sharing moments, ideas, and memories.
          Thank you for joining us on this exciting journey as we shape the future of social networking
          together.
        </InfoCard>
        <InfoCard
          title="Join us now"
          author="Naima Azam"
          to={user ? "/addblog" : "/register"}
          linkLabel={user ? "Share a post" : "Register"}
        >
          Welcome to InstaSohor, where you can freely express your thoughts and stay updated on what others
          are sharing. Explore a wide range of categories that cater to your interests and connect with a
          global community. InstaSohor is your gateway to sharing, discovering, and connecting with the world.
        </InfoCard>
      </div>
    </section>
  );
};
