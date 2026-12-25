import { useRef } from 'react';
import { useLoaderData, useSearchParams } from 'react-router';
import FilterBar from '../../components/common/FilterBar.jsx';
import PageMeta from '../../components/common/PageMeta.jsx';
import ProjectList from '../../components/common/ProjectList.jsx';
import ViewToggle from '../../components/common/ViewToggle.jsx';
import { media } from '../../config/media.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useStoredChoice } from '../../hooks/useStoredChoice.js';
import { useSwapTransition } from '../../hooks/useSwapTransition.js';
import TitleLines from '../../components/ui/TitleLines.jsx';
import styles from './WorkPage.module.css';

const VIEWS = ['list', 'grid'];

export default function WorkPage() {
  const { copy, projects, categories } = useLoaderData();
  const [params] = useSearchParams();
  const resultsRef = useRef(null);
  const finePointer = useMediaQuery(media.finePointer);
  const desktop = useMediaQuery(media.desktop);
  const [storedView, setView] = useStoredChoice('work-view', VIEWS);
  const canChooseView = desktop && finePointer;

  // An unknown category in the address shows everything.
  const active = categories.find((category) => category.slug === params.get('category'))?.slug ?? '';
  const view = canChooseView ? storedView : 'grid';
  const [shownCategory, shownView] = useSwapTransition(resultsRef, `${active}|${view}`).split('|');
  const category = categories.find((item) => item.slug === shownCategory);
  const results = category ? projects.filter((project) => project.category === category.name) : projects;
  const announcement = copy.work.shown[results.length === 1 ? 'one' : 'other'];

  return (
    <div className={`container ${styles.page}`}>
      <PageMeta title={copy.headings.work} description={copy.meta.work} />
      <h1 className={styles.title} data-enter>
        <TitleLines lines={copy.work.title} />
      </h1>

      <div className={styles.controls} data-enter>
        <FilterBar
          options={[{ slug: '', name: copy.work.all, count: projects.length }, ...categories]}
          active={active}
          label={copy.work.filterLabel}
        />
        {canChooseView && (
          <ViewToggle value={storedView} onChange={setView} labels={copy.work} label={copy.work.viewLabel} />
        )}
      </div>

      <p className="visually-hidden" role="status">
        {announcement.replace('{count}', results.length)}
      </p>

      <div data-enter>
        <div ref={resultsRef}>
          <ProjectList projects={results} headingLevel="h2" view={shownView} detailed />
        </div>
      </div>
    </div>
  );
}
