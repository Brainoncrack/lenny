import { Card, CardContent } from "./card";

export function PackageSkeleton() {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      {[...Array(3)].map((_, i) => (
        <Card key={i} className="bg-black/50 border-white/20 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="animate-pulse space-y-4">
              <div className="h-12 w-12 bg-white/10 rounded-full mx-auto" />
              <div className="h-6 bg-white/10 rounded mx-auto w-3/4" />
              <div className="h-4 bg-white/10 rounded mx-auto w-1/2" />
              <div className="h-8 bg-white/10 rounded mx-auto w-1/3" />
              <div className="space-y-2">
                {[...Array(4)].map((_, j) => (
                  <div key={j} className="h-4 bg-white/10 rounded" />
                ))}
              </div>
              <div className="h-12 bg-white/10 rounded" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}