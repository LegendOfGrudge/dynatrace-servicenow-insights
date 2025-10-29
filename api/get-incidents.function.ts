import { CredentialsDetailsUsernamePasswordResponseElement, credentialVaultClient } from "@dynatrace-sdk/client-classic-environment-v2";

const statusMap = {
  '1': {
    priority: 'Critical',
    severity: 'Critical'
  },
  '2': {
    priority: 'High',
    severity: 'Major'
  },
  '3': {
    priority: 'Medium',
    severity: 'Minor'
  },
  '4': {
    priority: 'Low',
    severity: 'Warning'
  },
  '5': {
    priority: 'Planning'
  }
}

const stateMap = {
  '1': {
    state: 'New'
  },
  '2': {
    state: 'In Progress'
  },
  '3': {
    state: 'On Hold'
  },
  '4': {
    state: 'Awaiting User Info'
  },
  '5': {
    state: 'Awaiting Evidence'
  },
  '6': {
    state: 'Resolved'
  },
  '7': {
    state: 'Closed'
  },
  '8': {
    state: 'Cancelled'
  }
}

async function getApiCredentialsFromVault(credentialId) {
  try {
    const apiCredentials = await credentialVaultClient.getCredentialsDetails({
      id: credentialId,
    }) as CredentialsDetailsUsernamePasswordResponseElement;

    if (apiCredentials) {
      return apiCredentials;
    } else {
      throw new Error("API not found in credential details.");
    }
  } catch (error) {
    console.error("Error retrieving API from credential vault:", error);
    throw error;
  }
}

export default async function () {
  const apiCredentials = await getApiCredentialsFromVault("CREDENTIALS_VAULT-DE85B93EFFAAF898");

  const instance = "https://optimizincdemo3.service-now.com";
  const username = apiCredentials.username;
  const password = apiCredentials.password;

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

  return incidents.result.map((item) => ({
    ...item,
    priority: statusMap[item.priority].priority,
    severity: statusMap[item.severity].severity,
    state: stateMap[item.state].state
  }));;
}