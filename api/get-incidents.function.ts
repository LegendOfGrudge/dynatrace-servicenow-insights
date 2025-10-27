
export default async function () {
  const instance = "https://optimizincdemo3.service-now.com";
  const username = "admin";
  const password = "wL9QYnV*Y$#6v2";

  // Encode credentials for Basic Auth
  const encodedAuth = btoa(`${username}:${password}`);

  const url = `${instance}/api/now/table/incident?sysparm_query=ORDERBYDESCsys_created_on`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      "Accept": "application/json",
      "Authorization": `Basic ${encodedAuth}`
    }
  })
  let incidents = await res.json();

  return incidents.result;
}