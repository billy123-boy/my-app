import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"
import VideoPlayer from "@/components/video-player"
import { siteConfig } from "@/config/site"
import { MainNav } from "@/components/main-nav"
import { ThemeToggle } from "@/components/theme-toggle"

export default function EnvironmentalAwarenessVideoPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-green-600 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <img src="/images/logo.png" alt="Logo" className="h-10 w-auto" />
              <span className="font-bold">{siteConfig.name}</span>
            </Link>
            <MainNav items={siteConfig.mainNav} />
            <div className="flex gap-2">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <Button asChild variant="outline" className="mb-6">
              <Link href="/resources" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" /> Back to Resources
              </Link>
            </Button>

            <h2 className="text-3xl font-bold mb-8 text-gray-800">Environmental Awareness Video</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <VideoPlayer
                  src="/videos/environmental-awareness.mp4"
                  title="Understanding Our Environmental Impact"
                  poster="/images/video-thumbnail.jpg"
                />

                <div className="mt-8">
                  <h3 className="text-2xl font-bold mb-4 text-green-600">Video Description</h3>
                  <p className="text-gray-700 mb-4">
                    This educational video explores how our daily actions affect the environment around us. Led by
                    Asiinguza Billy, this presentation helps Ugandans understand the importance of environmental
                    conservation and sustainable practices.
                  </p>
                  <p className="text-gray-700 mb-4">The video covers key environmental topics including:</p>
                  <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                    <li>The impact of waste disposal on Uganda's ecosystem</li>
                    <li>How water pollution affects community health across the country</li>
                    <li>Simple steps everyone can take to reduce their environmental footprint</li>
                    <li>The importance of community involvement in environmental conservation</li>
                    <li>Success stories from our environmental initiatives across Uganda</li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-1">
                <h3 className="text-xl font-bold mb-4 text-green-600">Related Resources</h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <h4 className="font-bold mb-2">Waste Sorting Demonstration</h4>
                    <p className="text-gray-600 text-sm mb-3">
                      Learn how to properly sort different types of waste for recycling and disposal.
                    </p>
                    <Button asChild variant="outline" size="sm" className="w-full">
                      <Link href="/resources/videos/waste-sorting">Watch Video</Link>
                    </Button>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <h4 className="font-bold mb-2">Water Conservation Techniques</h4>
                    <p className="text-gray-600 text-sm mb-3">
                      Practical demonstrations of water-saving methods for home and school.
                    </p>
                    <Button asChild variant="outline" size="sm" className="w-full">
                      <Link href="/resources/videos/water-saving">Watch Video</Link>
                    </Button>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <h4 className="font-bold mb-2">Creative Upcycling Ideas</h4>
                    <p className="text-gray-600 text-sm mb-3">
                      Turn waste materials into useful items with these creative upcycling projects.
                    </p>
                    <Button asChild variant="outline" size="sm" className="w-full">
                      <Link href="/resources/videos/upcycling-ideas">Watch Video</Link>
                    </Button>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-xl font-bold mb-4 text-green-600">Download Materials</h3>
                  <div className="space-y-3">
                    <Button asChild variant="outline" size="sm" className="w-full">
                      <a href="/files/environmental-impact-presentation.pdf" download>
                        Download Presentation Slides
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="w-full">
                      <a href="/files/environmental-worksheet.pdf" download>
                        Download Activity Worksheet
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Kitebi, Uganda</h3>
              <p className="text-gray-300">
                Environmental Awareness Initiative
                <br />
                Kitebi, Lubowa
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Contact</h3>
              <p className="text-gray-300">
                Asiinguza Billy
                <br />
                Senior 4 North
                <br />
                Email: asiinguzabilly@gmail.com
                <br />
                Phone: 0785491882
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/campaigns" className="hover:underline">
                    Campaigns
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="hover:underline">
                    Resources
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:underline">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Kitebi, Uganda Environmental Initiative. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
} 