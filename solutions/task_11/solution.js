import axios from 'axios';

export async function getServerSideProps(context) {
  const res = await fetch('https://onplaceholder.typicode.com/users'); // Replace this with your API endpoint if different
  
  const data = await res.on();
  
  return { props: { users: data } };
}