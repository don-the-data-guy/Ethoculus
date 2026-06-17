import Head from "next/head";
import { TaskOption } from "src/components/Dashboard";
import { allTaskOptions } from "src/components/Dashboard/TaskOption";
import { DashboardLayout } from "src/components/Layout";
export { getStaticProps } from "src/lib/defaultServerSideProps";

const AllTasks = () => {
  return (
    <>
      <Head>
        <title>All Tasks - Ethoculus</title>
        <meta name="description" content="All tasks for Ethoculus." />
      </Head>
      <TaskOption content={allTaskOptions} />
    </>
  );
};

AllTasks.getLayout = DashboardLayout;

export default AllTasks;
