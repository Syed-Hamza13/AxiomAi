import {
  Files,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

function StatsCards({ policies = [] }) {

  const uploaded = policies.length;

  const ready = policies.filter(
    (policy) => policy.status === "READY"
  ).length;

  const processing = policies.filter(
    (policy) => policy.status === "PROCESSING"
  ).length;

  const cards = [
    {
      title: "Uploaded Policies",
      value: uploaded,
      icon: Files,
      color: "text-blue-600",
    },

    {
      title: "Ready Documents",
      value: ready,
      icon: CheckCircle2,
      color: "text-emerald-600",
    },

    {
      title: "Processing",
      value: processing,
      icon: LoaderCircle,
      color: "text-amber-500",
      spin: true,
    },
  ];

  return (
    <div
      className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-4
      "
    >

      {cards.map((card) => {

        const Icon = card.icon;

        return (

          <div
            key={card.title}
            className="
              rounded-2xl
              border
              dark:border-zinc-800
              border-zinc-200

              dark:bg-zinc-900
              bg-white

              p-4
            "
          >

            <div className="flex items-center justify-between">

              <p
                className="
                  text-sm
                  dark:text-zinc-400
                  text-zinc-500
                "
              >
                {card.title}
              </p>

              <Icon
                className={`
                  w-5
                  h-5
                  ${card.color}
                  ${card.spin ? "animate-spin" : ""}
                `}
              />

            </div>

            <h2
              className="
                mt-3
                text-2xl
                font-bold
                dark:text-white
                text-zinc-900
              "
            >
              {card.value}
            </h2>

          </div>

        );

      })}

    </div>
  );
}

export default StatsCards;