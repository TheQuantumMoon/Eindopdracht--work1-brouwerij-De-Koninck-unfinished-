(() => {
  // select the elements------------------------------------------------------------------------
  const $eventContainer = document.getElementById("js-event-container");

  function lengthenMonth(shortMonth) {
    const months = {
      Jan: "Januari",
      Feb: "Februari",
      Mrt: "Maart",
      Apr: "April",
      Mei: "Mei",
      Jun: "Juni",
      Jul: "Juli",
      Aug: "Augustus",
      Sep: "September",
      Okt: "Oktober",
      Nov: "November",
      Dec: "December",
    };
    return months[shortMonth] || shortMonth;
  }

  async function fetchRenderEvents() {
    const url = "https://www.pgm.gent/data/dekoninck/events.json";
    const response = await fetch(url);
    const events = await response.json();
    console.log(events);

    let html = "";
    let months = [];
    for (const event of events) {
      if (!months.includes(event.date_month)) {
        months.push(event.date_month);
        html += `<h2 class="bebas extra-very-large center uppercase red">${lengthenMonth(event.date_month)}</h2>`;
      }
      const shortDay =
        event.date_day === "Vrijdag"
          ? event.date_day.slice(0, 4)
          : event.date_day.slice(0, 3);
      html += `
        <article class="event">
            <div class="calender">
                <div class="calender-month bebas extra-medium center uppercase white">${event.date_month}</div>
                <div class="calender-date bebas very-larger">${event.date_day_number}</div>
            </div>

            <div class="info">
                <p class="subtitle hepta medium uppercase">${event.subtitle}</p>
                <h3 class="title bebas extra-large uppercase red">${event.title}</h3>
                <p class="date-time hepta large">
                <time><b>${shortDay} ${event.date_day_number} ${event.date_month}</b></time>/
                <time>${event.time_start} - ${event.time_end}</time>
                </p>
                <p class="description cabin medium grey">${event.description}</p>
            </div>

            <div class="link">
                <a class="bebas small uppercase nowrap" href="${event.link_url}">${event.link_title}</a>
            </div>

        </article>
        `;
    }
    $eventContainer.innerHTML = html;
  }

  // start ---------------------------------------------------------------------------------------------------

  fetchRenderEvents();
})();
