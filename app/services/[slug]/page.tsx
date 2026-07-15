import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CourseDetailContent from '../../components/CourseDetailContent';
import { courses } from '../../content';

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.id,
  }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((c) => c.id === slug);

  if (!course) {
    return { title: 'Course Not Found | Kalika Tuition' };
  }

  return {
    title: `${course.title} | Kalika Tuition`,
    description: course.description,
    openGraph: {
      title: `${course.title} — Kalika Tuition`,
      description: course.description,
      images: [{ url: course.image, alt: course.alt }],
    },
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = courses.find((c) => c.id === slug);

  if (!course) {
    notFound();
  }

  return (
    <main className="page-shell min-h-[100svh] bg-white">
      <Navbar />
      <CourseDetailContent course={course} />
      <Footer />
    </main>
  );
}
