--
-- PostgreSQL database dump
--

-- Dumped from database version 17.6 (Ubuntu 17.6-1.pgdg22.04+1)
-- Dumped by pg_dump version 17.5 (Ubuntu 17.5-1.pgdg22.04+1)

-- Started on 2025-11-20 12:02:55 IST

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 3434 (class 1262 OID 19343)
-- Name: test; Type: DATABASE; Schema: -; Owner: postgres
--

CREATE DATABASE test WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_IN';


ALTER DATABASE test OWNER TO postgres;

\connect test

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 220 (class 1259 OID 28454)
-- Name: books; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.books (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    author text NOT NULL,
    price numeric(10,2) NOT NULL,
    in_stock boolean DEFAULT true,
    rating real,
    published_date date,
    last_updated timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.books OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 28453)
-- Name: books_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.books_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.books_id_seq OWNER TO postgres;

--
-- TOC entry 3435 (class 0 OID 0)
-- Dependencies: 219
-- Name: books_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.books_id_seq OWNED BY public.books.id;


--
-- TOC entry 3277 (class 2604 OID 28457)
-- Name: books id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.books ALTER COLUMN id SET DEFAULT nextval('public.books_id_seq'::regclass);


--
-- TOC entry 3428 (class 0 OID 28454)
-- Dependencies: 220
-- Data for Name: books; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.books (id, title, author, price, in_stock, rating, published_date, last_updated) FROM stdin;
1	The Pragmatic Programmer	Andrew Hunt & David Thomas	42.99	t	4.8	1999-10-30	2023-01-01 10:00:00
2	Clean Code	Robert C. Martin	35.50	t	4.7	2008-08-01	2023-02-15 12:30:00
3	Design Patterns	Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides	55.00	f	4.5	1994-11-10	2023-03-20 14:45:00
4	You Don’t Know JS	Kyle Simpson	27.75	t	4.6	2015-12-28	2023-04-05 09:00:00
6	Designing Machine Learning Systems	Chip Huyen	24.99	t	4.9	2021-06-18	2025-11-19 11:46:12.542182
7	Hands-On Large Language Models: Language Understanding and Generation	Jay Alammar , Maarten Grootendorst	47.06	f	4.6	2024-07-06	2025-11-19 11:46:59.530851
5	Introduction to Algorithms	Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein	89.99	f	4.9	2009-07-31	2025-11-19 11:58:52.326478
\.


--
-- TOC entry 3436 (class 0 OID 0)
-- Dependencies: 219
-- Name: books_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.books_id_seq', 8, true);


--
-- TOC entry 3281 (class 2606 OID 28463)
-- Name: books books_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.books
    ADD CONSTRAINT books_pkey PRIMARY KEY (id);


-- Completed on 2025-11-20 12:02:55 IST

--
-- PostgreSQL database dump complete
--

