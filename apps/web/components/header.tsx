import { Navbar1 } from "@/components/ui/navbar-1";
import { navigation } from "@/content/site";

export function Header() {
  return (
    <Navbar1
      links={navigation}
      logo={{
        src: "/images/logo-black.webp",
        darkBgSrc: "/images/logo-gold.webp",
        width: 344,
        height: 297,
        label: "Sage Partners",
      }}
      action={{ href: "/contact", label: "Discuss a Mandate" }}
      contactAction={{ href: "#enquiry-form", label: "Submit an Enquiry" }}
    />
  );
}
