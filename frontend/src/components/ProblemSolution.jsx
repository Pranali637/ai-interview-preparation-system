import React from "react";
import "../interview/styles/ProblemSolution.css";

const ProblemSolution = () => {
  return (
    <section className="problem-solution">

      {/* SECTION HEADER */}
      <div className="ps-header">

        <span className="ps-label">
          WHY AI INTERVIEW PREPARATION?
        </span>

        <h2>
          Preparing for an interview
          <br />
          shouldn't feel <span>uncertain.</span>
        </h2>

        <p>
          Reading questions is easy. Performing under interview
          pressure is different. Our platform helps you practice
          the experience, not just the questions.
        </p>

      </div>


      {/* MAIN CONTENT */}
      <div className="ps-container">

        {/* PROBLEM SIDE */}
        <div className="problem-card">

          <div className="card-top">

            <div className="card-icon problem-icon">
              ?
            </div>

            <div>
              <span className="card-label">
                THE PROBLEM
              </span>

              <h3>
                Traditional preparation
              </h3>
            </div>

          </div>


          <div className="problem-list">

            <div className="problem-item">
              <span className="cross">×</span>

              <div>
                <strong>
                  You don't know what you'll be asked
                </strong>

                <p>
                  Predefined question lists cannot recreate
                  the unpredictability of a real interview.
                </p>
              </div>
            </div>


            <div className="problem-item">
              <span className="cross">×</span>

              <div>
                <strong>
                  No realistic interview experience
                </strong>

                <p>
                  Reading answers doesn't prepare you for
                  speaking and thinking under pressure.
                </p>
              </div>
            </div>


            <div className="problem-item">
              <span className="cross">×</span>

              <div>
                <strong>
                  Little or no personalized feedback
                </strong>

                <p>
                  You may know whether an answer is correct,
                  but not how to make it better.
                </p>
              </div>
            </div>

          </div>

        </div>


        {/* CENTER CONNECTOR */}
        <div className="ps-connector">

          <div className="connector-line"></div>

          <div className="connector-circle">
            ✦
          </div>

          <div className="connector-line"></div>

        </div>


        {/* SOLUTION SIDE */}
        <div className="solution-card">

          <div className="card-top">

            <div className="card-icon solution-icon">
              ✦
            </div>

            <div>
              <span className="card-label">
                OUR SOLUTION
              </span>

              <h3>
                Your AI Interviewer
              </h3>
            </div>

          </div>


          <div className="solution-list">

            <div className="solution-item">

              <span className="check">✓</span>

              <div>
                <strong>
                  Dynamic AI-powered questions
                </strong>

                <p>
                  Practice with questions tailored to your
                  interview and experience.
                </p>
              </div>

            </div>


            <div className="solution-item">

              <span className="check">✓</span>

              <div>
                <strong>
                  Real interview interaction
                </strong>

                <p>
                  Choose text or voice and experience an
                  interview that feels more natural.
                </p>
              </div>

            </div>


            <div className="solution-item">

              <span className="check">✓</span>

              <div>
                <strong>
                  Personalized AI feedback
                </strong>

                <p>
                  Understand your strengths, weaknesses,
                  score and areas for improvement.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* BOTTOM STATEMENT */}
      <div className="ps-bottom">

        <div className="ps-line"></div>

        <p>
          <span>Practice the interview.</span>
          Not just the questions.
        </p>

        <div className="ps-line"></div>

      </div>

    </section>
  );
};

export default ProblemSolution;