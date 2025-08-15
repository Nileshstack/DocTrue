import bannerImage from "../assets/back.jpg";

export default function Card() {
  return (
    <section className="bg-gray-30 w-full flex justify-center py-6">
      <div
        className="relative rounded-lg overflow-hidden max-w-5xl w-full h-120 flex items-end"
        style={{
          backgroundImage: `url(${bannerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
        }}
      >
        <div className="absolute inset-0 bg-opacity-40"></div>

        <div className="relative z-10 p-8 max-w-lg text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Get in Touch
          </h2>
          <p className="text-sm md:text-base text-gray-200 leading-relaxed">
            Have questions or need support? We’re ready to assist you. Our
            friendly team is committed to offering quick, clear answers. The
            subtle background visuals highlight our focus on communication and
            customer care.
          </p>
        </div>
      </div>
    </section>
  );
}
