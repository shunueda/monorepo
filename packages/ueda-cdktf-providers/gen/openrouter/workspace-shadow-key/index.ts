// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace_shadow_key
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface WorkspaceShadowKeyConfig extends cdktf.TerraformMetaArguments {
  /**
  * The `hash` of a live API key owned by this workspace. Never pass the key secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace_shadow_key#key_hash WorkspaceShadowKey#key_hash}
  */
  readonly keyHash: string;
  /**
  * Workspace UUID. Changing it replaces the assignment. If the destination is known during planning, Terraform checks that it exists and has no shadow key before removing the current assignment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace_shadow_key#workspace_id WorkspaceShadowKey#workspace_id}
  */
  readonly workspaceId: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace_shadow_key openrouter_workspace_shadow_key}
*/
export class WorkspaceShadowKey extends cdktf.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_workspace_shadow_key";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a WorkspaceShadowKey resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the WorkspaceShadowKey to import
  * @param importFromId The id of the existing WorkspaceShadowKey that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace_shadow_key#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the WorkspaceShadowKey to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_workspace_shadow_key", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace_shadow_key openrouter_workspace_shadow_key} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options WorkspaceShadowKeyConfig
  */
  public constructor(scope: Construct, id: string, config: WorkspaceShadowKeyConfig) {
    super(scope, id, {
      terraformResourceType: 'openrouter_workspace_shadow_key',
      terraformGeneratorMetadata: {
        providerName: 'openrouter',
        providerVersion: '0.3.511'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._keyHash = config.keyHash;
    this._workspaceId = config.workspaceId;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // key_hash - computed: false, optional: false, required: true
  private _keyHash?: string; 
  public get keyHash() {
    return this.getStringAttribute('key_hash');
  }
  public set keyHash(value: string) {
    this._keyHash = value;
  }
  // Temporarily expose input value. Use with caution.
  public get keyHashInput() {
    return this._keyHash;
  }

  // workspace_id - computed: false, optional: false, required: true
  private _workspaceId?: string; 
  public get workspaceId() {
    return this.getStringAttribute('workspace_id');
  }
  public set workspaceId(value: string) {
    this._workspaceId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceIdInput() {
    return this._workspaceId;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      key_hash: cdktf.stringToTerraform(this._keyHash),
      workspace_id: cdktf.stringToTerraform(this._workspaceId),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      key_hash: {
        value: cdktf.stringToHclTerraform(this._keyHash),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      workspace_id: {
        value: cdktf.stringToHclTerraform(this._workspaceId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
