import  Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";

export default function Footer ()  {
  return (
    <footer className="bg-card border-t border-border bg-gradient-to-br from-gray-900 via-gray-800 to-black border border-gray-700 shadow-[0_20px_50px_rgba(8,_112,_184,_0.7)]">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="text-lg font-heading font-bold">
                <span className="text-blue-600">Class</span>
                <span className="text-yellow-400">Bridge</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Connecting learners and schools, seamlessly across Myanmar.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4 text-yellow-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-blue-600 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/browse" className="text-muted-foreground hover:text-blue-600 transition-colors text-sm">
                  Browse Classes
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-blue-600 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-blue-600 transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4 text-yellow-400">For Schools</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/register" className="text-muted-foreground hover:text-blue-600 transition-colors text-sm">
                  Register School
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-muted-foreground hover:text-blue-600 transition-colors text-sm">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4 text-yellow-400">Contact Info</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-muted-foreground text-sm">
                <Mail className="h-4 w-4" />
                <span>info@classbridge.mm</span>
              </li>
              <li className="flex items-center space-x-2 text-muted-foreground text-sm">
                <Phone className="h-4 w-4" />
                <span>+95 9 XXX XXX XXX</span>
              </li>
              <li className="flex items-center space-x-2 text-muted-foreground text-sm">
                <MapPin className="h-4 w-4" />
                <span>Yangon, Myanmar</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ClassBridge Myanmar. All rights reserved.</p>
        </div>
      </div>

    </footer>
    
  );
};