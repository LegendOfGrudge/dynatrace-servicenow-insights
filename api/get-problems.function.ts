import { CredentialsDetailsUsernamePasswordResponseElement, credentialVaultClient } from "@dynatrace-sdk/client-classic-environment-v2";

const statusMap = {
  '1': {
    priority: 'Critical'
  },
  '2': {
    priority: 'High'
  },
  '3': {
    priority: 'Medium'
  },
  '4': {
    priority: 'Low'
  },
  '5': {
    priority: 'Planning'
  }
}

const stateMap = {
  '101': {
    state: 'New'
  },
  '102': {
    state: 'Assess'
  },
  '103': {
    state: 'Root Cause Analysis'
  },
  '104': {
    state: 'Fix In Progress'
  },
  '105': {
    state: 'Resolved'
  },
  '106': {
    state: 'Closed'
  },
  '107': {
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

  const url = `${instance}/api/now/table/problem?sysparm_query=ORDERBYDESCsys_created_on`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      "Accept": "application/json",
      "Authorization": `Basic ${encodedAuth}`
    }
  })
  let problems = await res.json();

  return problems.result.map((item) => ({
    ...item,
    priority: statusMap[item.priority].priority,
    state: stateMap[item.state].state
  }));;
}
