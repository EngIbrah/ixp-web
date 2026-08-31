import SectionHeading from "@/components/ui/SectionHeading";

export default function IXPMap() {
  return (
    <section className="container-tix py-10">
      <SectionHeading
        title="Our IXP"
        description="Organizations representing the forefront of internet service provision, working collaboratively to enhance connectivity, foster innovation, and support one another in delivering reliable services across Tanzania."
      />

      <div className="mt-8 w-full overflow-hidden">
        <img
          src="/assets/map.png"
          alt="Tanzania IXP Network Map"
          className="h-auto w-full object-cover"
        />
      </div>
    </section>
  );
}