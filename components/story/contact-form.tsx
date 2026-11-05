// Same behavior as your ContactSection: a native POST to Formspree.
const field =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-ring";

export function ContactForm() {
  return (
    <form action="https://formspree.io/f/mgoqdgvz" method="POST" className="mt-6 space-y-4" >
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium" > Name </label>
        < input id="name" name="name" type="text" required placeholder="Your name" className={field} />
      </div>
      < div >
        <label htmlFor="email" className="mb-1 block text-sm font-medium" > Email Address </label>
        < input id="email" name="_replyto" type="email" required placeholder="name@example.com" className={field} />
      </div>
      < div >
        <label htmlFor="message" className="mb-1 block text-sm font-medium" > Message </label>
        < textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell me about your project or architecture needs..."
          className={field}
        />
      </div>
      < button
        type="submit"
        className="rounded-md bg-foreground px-4 py-2 text-background hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Send Message
      </button>
    </form>
  );
}
