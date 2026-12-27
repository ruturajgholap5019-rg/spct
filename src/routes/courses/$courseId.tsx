import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail, Phone } from "lucide-react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { courseList } from "@/data/courses";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/courses/$courseId")({
  head: () => ({
    meta: [{ title: "Course Information | Shankarrao Patil Charitable Trust" }],
  }),
  component: CourseDetailPage,
});

const categoryLabels = {
  fashion: "Fashion & personal care",
  it: "Digital & workplace skills",
  govt: "Government-linked training",
} as const;

function CourseDetailPage() {
  const { courseId } = Route.useParams();
  const course = courseList.find((item) => item.id === courseId);

  if (!course) {
    return (
      <PageLayout>
        <PageHero
          eyebrow="Course directory"
          title="Course information is not available"
          description="The requested course could not be found in the current course directory."
        >
          <Link
            to="/courses/"
            className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to course directory
          </Link>
        </PageHero>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHero
        eyebrow={categoryLabels[course.category]}
        title={course.title}
        description={course.note}
      >
        <Link
          to="/courses/"
          hash="course-directory"
          className="inline-flex items-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-5 py-2.5 text-sm font-bold text-brand-navy"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to course directory
        </Link>
      </PageHero>

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              About this course area
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-navy">
              Practical learning and skill development
            </h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              This course title and description appear in SPCT's existing course records. The
              directory is provided to show the learning areas recorded by the Trust; it does not
              confirm that a batch is currently running or open for admission.
            </p>
            <div className="mt-8 rounded-[1.5rem] border border-border bg-surface p-6">
              <h3 className="font-serif text-xl font-semibold text-brand-navy">
                Details to confirm before applying
              </h3>
              <ul className="mt-4 grid gap-3 text-sm leading-6 text-muted-foreground sm:grid-cols-2">
                <li>Current batch availability and start date</li>
                <li>Eligibility and prerequisites</li>
                <li>Course duration and delivery mode</li>
                <li>Fees, subsidy and payment terms</li>
                <li>Certification or awarding body</li>
                <li>Admission and selection process</li>
              </ul>
            </div>
          </div>

          <aside className="h-fit rounded-[1.5rem] bg-brand-navy p-6 text-primary-foreground">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/65">
              Course availability
            </p>
            <h2 className="mt-2 font-serif text-xl font-semibold">Confirm with SPCT</h2>
            <p className="mt-3 text-sm leading-6 text-primary-foreground/75">
              Please contact the Trust to check whether this course is being offered, and to receive
              the latest eligibility, duration, fee and certification details.
            </p>
            <a
              href={`tel:${trustInfo.phone}`}
              className="mt-5 flex items-center gap-2 text-sm font-bold"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              {trustInfo.phone}
            </a>
            <a
              href={`mailto:${trustInfo.email}`}
              className="mt-3 flex items-center gap-2 text-sm font-bold"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              Email SPCT
            </a>
          </aside>
        </div>
      </section>
    </PageLayout>
  );
}
