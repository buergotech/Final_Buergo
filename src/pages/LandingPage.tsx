interface LandingPageProps {
  onGetStarted: () => void;
}

function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <main className="landing-page">
      <div className="landing-overlay"></div>

      <div className="landing-container">
        <section className="landing-left">
          <h1>
            Conference Expense
            <br />
            Planner
          </h1>

          <p>Plan your next major event with us!</p>

          <button
            className="start-button"
            onClick={onGetStarted}
          >
            Get Started
          </button>
        </section>

        <section className="landing-right">
          <p>
            Welcome to Conference Expense Planner, your trusted
            partner in simplifying conference planning and
            budgeting. We understand the importance of organizing
            successful events while keeping expenses under control.
            Our application helps you plan your conference with ease.
          </p>

          <p>
            With our Conference Expense Planner, you can select
            venues, choose necessary equipment, and organize meals
            according to your event requirements. Everything is
            designed to make conference planning easier and more
            convenient.
          </p>

          <p>
            Our goal is to help you manage your conference expenses
            efficiently. Whether you are organizing a small meeting
            or a large conference, our planner allows you to
            calculate costs and review your total estimated expenses
            in one place.
          </p>
        </section>
      </div>
    </main>
  );
}

export default LandingPage;