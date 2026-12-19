import { href } from '../router';

export function ComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <section>
      <h1>{title}</h1>
      <p class="lead">{text}</p>
      <a class="btn" href={href('')}>Về trang chủ</a>
    </section>
  );
}
