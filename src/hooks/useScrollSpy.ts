import { useEffect, useState } from 'react';

export function useScrollSpy(sectionIds: readonly string[], offset = 140) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'hero');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 64);

      const probe = scrollY + offset;
      let current = sectionIds[0] ?? 'hero';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.offsetTop <= probe) {
          current = id;
        }
      }

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        const lastId = sectionIds[sectionIds.length - 1];
        if (lastId) current = lastId;
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return { activeId, isScrolled };
}
