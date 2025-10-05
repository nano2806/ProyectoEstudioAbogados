import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className="mx-auto text-center text-6xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl xl:text-8xl">
          Sistema
          <span className="block bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent px-2">
            Corporativo
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-center text-xl text-gray-600 dark:text-gray-400">
          Plataforma integral para optimización de procesos internos
        </p>
        <div className="mx-auto mt-10 max-w-xl sm:flex sm:justify-center md:mt-8 gap-4">
          <Link href="/login" className="btn-primary">
            Iniciar Sesión
          </Link>
          <Link href="/register" className="btn-secondary">
            Registrarse
          </Link>
        </div>
      </main>
      <footer className={styles.footer}>
        <a
          href="/about"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/info.svg"
            alt="Info icon"
            width={16}
            height={16}
          />
          Acerca de
        </a>
        <a
          href="/contact"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/mail.svg"
            alt="Mail icon"
            width={16}
            height={16}
          />
          Contacto →
        </a>
      </footer>
    </div>
  );
}
